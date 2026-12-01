import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiFileCopyLine,
  RiCheckLine,
  RiWhatsappFill,
  RiTwitterXFill,
  RiLinkedinFill,
  RiQuestionLine,
  RiArrowDownSLine,
  RiCodeSSlashLine,
  RiListCheck2,
} from "react-icons/ri";
import SEO from "../components/SEO";
import { blogsMeta } from "../data/blogs-meta";
import { projects } from "../data/projects";

const postModules = import.meta.glob("../data/posts/*.json");

const renderFormattedText = (text) => {
  if (!text) return null;

  const parts = [];
  let lastIdx = 0;
  const combinedRegex = /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`)/g;
  let match;

  while ((match = combinedRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.substring(lastIdx, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3];

      if (href.startsWith("/")) {
        parts.push(
          <Link
            key={match.index}
            to={href}
            className="text-zinc-100 hover:text-accent underline underline-offset-4 decoration-accent/50 hover:decoration-accent transition-colors"
          >
            {label}
          </Link>
        );
      } else {
        parts.push(
          <a
            key={match.index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-100 hover:text-accent underline underline-offset-4 decoration-accent/50 hover:decoration-accent transition-colors"
          >
            {label}
          </a>
        );
      }
    } else if (match[4]) {
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-zinc-900/90 text-zinc-200 font-mono text-xs border border-white/10 break-words"
        >
          {match[4]}
        </code>
      );
    }

    lastIdx = combinedRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.substring(lastIdx));
  }

  return parts;
};

const CodeSnippet = ({ code, language, caption }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-white/15 bg-[#090b10]/95 shadow-[0_14px_36px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.04] border-b border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2 text-zinc-400">
          <RiCodeSSlashLine size={13} />
          <span className="uppercase text-[11px] text-zinc-300">{language || "code"}</span>
          {caption && <span className="text-zinc-500 font-sans hidden sm:inline">· {caption}</span>}
        </div>

        <button
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <RiCheckLine className="text-emerald-400" size={13} />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <RiFileCopyLine size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed scrollbar-none">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const StatsGrid = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="my-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((stat, i) => (
        <div
          key={i}
          className="p-4 rounded-xl glass-panel glass-panel-hover flex flex-col justify-between"
        >
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
            {stat.label}
          </div>
          <div className="text-xl sm:text-2xl font-mono font-semibold text-white my-0.5">
            {stat.value}
          </div>
          {stat.desc && (
            <div className="text-xs text-zinc-400 font-light mt-1">
              {stat.desc}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const ArchitectureDiagram = ({ title, nodes, caption }) => {
  if (!nodes || nodes.length === 0) return null;

  return (
    <div className="my-8 rounded-xl glass-panel p-5 sm:p-6">
      <div className="text-xs font-mono font-medium uppercase tracking-wider text-zinc-400 mb-4">
        {title || "Architecture Flow"}
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
        {nodes.map((node, i) => (
          <React.Fragment key={i}>
            <div className="flex-1 p-3.5 rounded-lg glass-surface-lite hover:border-accent/35 text-center flex flex-col justify-center min-h-[72px] transition-colors">
              <div className="text-[10px] font-mono text-accent uppercase mb-0.5">
                Step {node.step || `0${i + 1}`}
              </div>
              <div className="font-medium text-xs sm:text-sm text-zinc-100">
                {node.label}
              </div>
              {node.sub && (
                <div className="text-[11px] text-zinc-400 mt-0.5">
                  {node.sub}
                </div>
              )}
            </div>

            {i < nodes.length - 1 && (
              <div className="flex items-center justify-center text-accent/70 md:rotate-0 rotate-90 py-1 md:py-0 font-mono text-xs">
                &rarr;
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {caption && (
        <p className="mt-4 pt-3 border-t border-white/10 text-xs text-zinc-400 font-mono text-center">
          {caption}
        </p>
      )}
    </div>
  );
};

const StepsPlaybook = ({ title, items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="my-8 space-y-3.5">
      {title && (
        <div className="text-xs font-mono font-medium uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
          <RiListCheck2 size={15} />
          <span>{title}</span>
        </div>
      )}

      {items.map((item, idx) => (
        <div
          key={idx}
          className="p-5 rounded-xl glass-panel flex gap-4 items-start"
        >
          <div className="text-xs font-mono font-semibold text-accent shrink-0 mt-0.5">
            {item.step || `0${idx + 1}`}
          </div>
          <div className="flex-1 space-y-1.5">
            <h4 className="text-sm sm:text-base font-semibold text-white">
              {item.title}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
              {renderFormattedText(item.desc)}
            </p>
            {item.code && (
              <div className="mt-2 rounded-lg bg-black/75 border border-white/10 p-2.5 font-mono text-xs text-zinc-200 overflow-x-auto">
                <code>{item.code}</code>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const CalloutBox = ({ title, text, variant = "info" }) => {
  const isAlert = variant === "critical" || (title && title.toLowerCase().includes("alert"));
  const borderColor = isAlert ? "border-l-red-500/80" : "border-l-accent/80";

  return (
    <div className={`my-6 p-4 sm:p-5 rounded-r-xl glass-panel border-l-2 ${borderColor}`}>
      {title && (
        <div className="text-xs font-mono font-medium uppercase tracking-wider text-zinc-200 mb-1.5">
          {title}
        </div>
      )}
      <p className="text-xs sm:text-sm leading-relaxed text-zinc-300 font-light">
        {renderFormattedText(text)}
      </p>
    </div>
  );
};

const ComparisonTable = ({ headers, rows }) => {
  return (
    <div className="my-8 overflow-x-auto rounded-xl glass-panel">
      <table className="w-full min-w-[480px] text-left text-xs sm:text-sm">
        <thead className="border-b border-white/10 text-zinc-400 font-mono text-xs uppercase tracking-wider bg-white/[0.03]">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="p-3.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`p-3.5 text-zinc-300 ${
                    cIdx === 0 ? "font-medium text-white font-mono" : ""
                  }`}
                >
                  {renderFormattedText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function BlogPost() {
  const { slug } = useParams();
  const meta = useMemo(
    () => blogsMeta.find((b) => b.slug === slug || b.id === slug) || null,
    [slug]
  );

  const [loadedPost, setLoadedPost] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState("");

  useEffect(() => {
    if (!meta) return;
    let cancelled = false;
    const loader = postModules[`../data/posts/${meta.slug}.json`];
    if (loader) {
      loader().then((mod) => {
        if (!cancelled) {
          setLoadedPost(mod.default || mod);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [meta]);

  const post = loadedPost && meta && loadedPost.slug === meta.slug ? loadedPost : null;
  const activePost = post || meta;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const currentIndex = meta ? blogsMeta.findIndex((b) => b.slug === meta.slug) : -1;
  const prevPost = currentIndex > 0 ? blogsMeta[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < blogsMeta.length - 1 ? blogsMeta[currentIndex + 1] : null;

  const relatedBlogs = useMemo(() => {
    if (!meta) return [];
    const currentTags = new Set((meta.tags || []).map((t) => t.toLowerCase()));
    return blogsMeta
      .filter((b) => b.slug !== meta.slug)
      .map((b) => {
        let score = b.category === meta.category ? 3 : 0;
        for (const t of b.tags || []) {
          if (currentTags.has(t.toLowerCase())) score += 2;
        }
        return { ...b, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [meta]);

  const relatedProject = activePost?.relatedProjectId
    ? projects.find((p) => p.id === activePost.relatedProjectId)
    : null;

  const currentUrl = typeof window !== "undefined" ? window.location.href : `https://aafaque.in/blog/${slug}/`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const headings = useMemo(() => {
    return post?.sections
      ? post.sections
          .filter((sec) => sec.type === "heading" && sec.level === 2)
          .map((sec, idx) => ({
            title: sec.title,
            id: `heading-${idx}`,
          }))
      : [];
  }, [post?.sections]);

  useEffect(() => {
    if (typeof window === "undefined" || headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeadingId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!meta) {
    return (
      <>
        <SEO section="notFound" noindex={true} />
        <div className="min-h-screen bg-transparent text-white flex flex-col items-center justify-center px-4 pt-24">
          <div className="glass-elevated rounded-2xl p-8 text-center max-w-md w-full">
            <h1 className="text-2xl font-semibold mb-3 font-mono">Article Not Found</h1>
            <p className="text-zinc-400 text-sm mb-6">
              The requested engineering article does not exist.
            </p>
            <Link
              to="/blog/"
              className="inline-block px-4 py-2 rounded-lg glass-pill text-zinc-200 text-xs font-mono hover:text-white hover:bg-white/[0.1] transition-colors"
            >
              ← Return to Articles
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO blogPost={activePost} />

      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-50 opacity-95"
      />

      <div className="min-h-screen bg-transparent text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-8">
            <Link
              to="/blog/"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <RiArrowLeftLine size={13} />
              <span>Articles &amp; Guides</span>
            </Link>

            <span className="uppercase tracking-wider text-accent font-semibold">
              {activePost.category}
            </span>
          </nav>

          <header className="mb-10 space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
              {activePost.title}
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg font-light leading-relaxed">
              {activePost.description}
            </p>

            <div className="pt-4 border-t border-b border-white/10 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-zinc-200 font-medium">{activePost.author?.name || "Aafaque Nazir"}</span>
                <span>·</span>
                <span>{activePost.publishedAt}</span>
                <span>·</span>
                <span>{activePost.readTime}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyLink}
                  aria-label="Copy link"
                  title="Copy link"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {copiedLink ? <RiCheckLine size={14} className="text-emerald-400" /> : <RiFileCopyLine size={14} />}
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(activePost.title)}&url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Share on X"
                  className="hover:text-white transition-colors"
                >
                  <RiTwitterXFill size={14} />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="hover:text-white transition-colors"
                >
                  <RiLinkedinFill size={14} />
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(activePost.title + " " + currentUrl)}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="hover:text-white transition-colors"
                >
                  <RiWhatsappFill size={14} />
                </a>
              </div>
            </div>
          </header>

          {post?.quickAnswer && (
            <div className="mb-10 p-5 rounded-xl glass-panel-accent border-l-2 border-l-accent">
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent font-medium mb-2">
                Executive Summary
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-light">
                {renderFormattedText(post.quickAnswer)}
              </p>
            </div>
          )}

          {headings.length > 0 && (
            <div className="mb-10 p-5 rounded-xl glass-panel">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <RiListCheck2 size={14} className="text-accent" />
                <span>Contents</span>
              </div>
              <ul className="space-y-1.5">
                {headings.map((h) => {
                  const isActive = activeHeadingId === h.id;
                  return (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`text-xs sm:text-sm transition-all block py-0.5 ${
                          isActive
                            ? "text-accent font-medium translate-x-1"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {h.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {!post ? (
            <div className="space-y-4 py-4" aria-busy="true">
              <div className="h-5 w-2/3 rounded bg-zinc-900 animate-pulse" />
              <div className="h-4 w-full rounded bg-zinc-900/70 animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-zinc-900/70 animate-pulse" />
              <div className="h-28 w-full rounded-xl bg-zinc-900/60 animate-pulse mt-4" />
            </div>
          ) : (
            <div className="space-y-7 text-zinc-300 leading-relaxed font-light text-sm sm:text-base">
              {post.sections.map((section, idx) => {
                if (section.type === "heading") {
                  const headingId = `heading-${post.sections.slice(0, idx + 1).filter((s) => s.type === "heading" && s.level === 2).length - 1}`;
                  if (section.level === 2) {
                    return (
                      <h2
                        id={headingId}
                        key={idx}
                        className="text-xl sm:text-2xl font-semibold text-white pt-8 tracking-tight scroll-mt-24 border-b border-white/10 pb-2.5"
                      >
                        {section.title}
                      </h2>
                    );
                  }
                  return (
                    <h3
                      key={idx}
                      className="text-lg sm:text-xl font-medium text-zinc-100 pt-5 tracking-tight"
                    >
                      {section.title}
                    </h3>
                  );
                }

                if (section.type === "paragraph") {
                  return (
                    <p key={idx} className="leading-relaxed text-zinc-300">
                      {renderFormattedText(section.text)}
                    </p>
                  );
                }

                if (section.type === "code") {
                  return (
                    <CodeSnippet
                      key={idx}
                      code={section.code}
                      language={section.language}
                      caption={section.caption}
                    />
                  );
                }

                if (section.type === "stats") {
                  return <StatsGrid key={idx} items={section.items} />;
                }

                if (section.type === "diagram") {
                  return (
                    <ArchitectureDiagram
                      key={idx}
                      title={section.title}
                      nodes={section.nodes}
                      caption={section.caption}
                    />
                  );
                }

                if (section.type === "steps") {
                  return (
                    <StepsPlaybook
                      key={idx}
                      title={section.title}
                      items={section.items}
                    />
                  );
                }

                if (section.type === "comparison") {
                  return (
                    <ComparisonTable
                      key={idx}
                      headers={section.headers}
                      rows={section.rows}
                    />
                  );
                }

                if (section.type === "callout") {
                  return (
                    <CalloutBox
                      key={idx}
                      title={section.title}
                      text={section.text}
                      variant={section.variant}
                    />
                  );
                }

                if (section.type === "list") {
                  return (
                    <ul key={idx} className="space-y-2.5 my-4 pl-4 list-disc text-zinc-400">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {renderFormattedText(item)}
                        </li>
                      ))}
                    </ul>
                  );
                }

                return null;
              })}
            </div>
          )}

          {relatedProject && (
            <div className="mt-14 p-6 rounded-2xl glass-panel-accent border-l-2 border-l-accent/80">
              <div className="text-[10px] font-mono uppercase tracking-wider text-accent mb-2">
                Related Project Architecture
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {relatedProject.title}
                  </h3>
                  <p className="text-xs text-zinc-300 line-clamp-2 max-w-lg mt-1 font-light">
                    {relatedProject.solution || relatedProject.description}
                  </p>
                </div>
                <Link
                  to={`/projects/${relatedProject.id}/`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg glass-pill text-zinc-200 hover:text-accent hover:border-accent/45 transition-colors text-xs font-mono whitespace-nowrap shrink-0"
                >
                  <span>View case study</span>
                  <RiArrowRightLine size={13} />
                </Link>
              </div>
            </div>
          )}

          {post?.faqs && post.faqs.length > 0 && (
            <div className="mt-14 pt-8 border-t border-white/10">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                <RiQuestionLine size={14} />
                <span>Frequently Asked Questions</span>
              </div>
              <h3 className="text-xl font-semibold text-white tracking-tight mb-6">
                Technical Details
              </h3>

              <div className="space-y-2.5">
                {post.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl overflow-hidden transition-all ${isOpen ? "glass-panel-accent" : "glass-panel glass-panel-hover"}`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full p-4 text-left flex items-center justify-between gap-4 font-medium text-zinc-100 hover:text-white transition-colors text-sm cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <RiArrowDownSLine
                          className={`text-zinc-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-accent" : ""
                          }`}
                          size={18}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed border-t border-white/10 pt-3">
                          {renderFormattedText(faq.answer)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-14 p-6 rounded-2xl glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-white">{activePost.author?.name || "Aafaque Nazir"}</h4>
              <p className="text-xs text-zinc-400 font-mono">{activePost.author?.role || "Freelance Full-Stack Developer"}</p>
            </div>
            <Link
              to="/contact/"
              className="self-start sm:self-center shrink-0 px-3.5 py-1.5 rounded-lg glass-pill text-zinc-200 hover:text-accent hover:border-accent/45 transition-colors text-xs font-mono"
            >
              Get in touch →
            </Link>
          </div>

          {relatedBlogs.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-4">
                Related Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {relatedBlogs.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}/`}
                    className="p-4 rounded-xl glass-panel glass-panel-hover flex flex-col justify-between gap-2 group"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-accent block mb-1">
                        {rel.category}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white line-clamp-2 leading-snug block">
                        {rel.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 group-hover:text-accent transition-colors">
                      Read guide →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevPost ? (
              <Link
                to={`/blog/${prevPost.slug}/`}
                className="p-4 rounded-xl glass-panel glass-panel-hover group flex flex-col"
              >
                <span className="text-[10px] font-mono text-zinc-400 group-hover:text-accent uppercase mb-1 transition-colors">
                  ← Previous
                </span>
                <span className="text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white transition-colors line-clamp-1">
                  {prevPost.title}
                </span>
              </Link>
            ) : <div />}

            {nextPost ? (
              <Link
                to={`/blog/${nextPost.slug}/`}
                className="p-4 rounded-xl glass-panel glass-panel-hover group flex flex-col sm:text-right"
              >
                <span className="text-[10px] font-mono text-zinc-400 group-hover:text-accent uppercase mb-1 transition-colors">
                  Next →
                </span>
                <span className="text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white transition-colors line-clamp-1">
                  {nextPost.title}
                </span>
              </Link>
            ) : <div />}
          </div>
        </article>
      </div>
    </>
  );
}
