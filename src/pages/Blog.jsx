import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  RiSearchLine,
  RiTimeLine,
  RiArrowRightLine,
  RiArticleLine,
  RiCloseLine,
} from "react-icons/ri";
import { blogsMeta } from "../data/blogs-meta";

const TOPIC_MAP = {
  "UI & Animation": "React & UI",
  "UI/UX & Animation": "React & UI",
  "Frontend Development": "React & UI",
  "Architecture & Frameworks": "React & UI",
  "Trending & Web Architecture": "React & UI",
  "Backend & Database": "Backend & AI",
  "Real-Time & Full-Stack": "Backend & AI",
  "AI & Full-Stack": "Backend & AI",
  "Performance Engineering": "Speed & SEO",
  "SEO & Growth": "Speed & SEO",
  "Security & Architecture": "Security",
  "Open Source & Architecture": "Security",
  "E-Commerce Engineering": "Business",
  "Client Acquisition & Guide": "Business",
  "Conversion Engineering": "Business",
};

const TOPIC_ORDER = ["All", "React & UI", "Backend & AI", "Speed & SEO", "Security", "Business"];

function getTopicLabel(category) {
  return TOPIC_MAP[category] || "Guides";
}

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");

  const topicCounts = useMemo(() => {
    const counts = { All: blogsMeta.length };
    blogsMeta.forEach((post) => {
      const topic = getTopicLabel(post.category);
      counts[topic] = (counts[topic] || 0) + 1;
    });
    return counts;
  }, []);

  const topics = useMemo(
    () => TOPIC_ORDER.filter((t) => t === "All" || (topicCounts[t] || 0) > 0),
    [topicCounts]
  );

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return blogsMeta.filter((post) => {
      const topic = getTopicLabel(post.category);
      const matchesTopic = selectedTopic === "All" || topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        topic.toLowerCase().includes(q) ||
        post.category?.toLowerCase().includes(q) ||
        post.tags?.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedTopic]);

  const showLeadBanner =
    !searchQuery.trim() && selectedTopic === "All" && filteredBlogs.length > 0;
  const leadPost = showLeadBanner ? filteredBlogs[0] : null;
  const indexPosts = showLeadBanner ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <div id="blog" className="min-h-screen bg-transparent text-white pt-24 sm:pt-32 pb-16">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Left-Aligned Header + Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 sm:mb-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-2">
              Blog · {blogsMeta.length} Articles
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-[0.96]">
              Articles &amp; Guides
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed mt-3">
              Practical guides on React, Next.js, databases, speed, and security.
            </p>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <div className="relative flex items-center">
              <RiSearchLine
                className="absolute left-3.5 text-zinc-500 pointer-events-none"
                size={15}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, topic, or keyword..."
                className="w-full pl-9 pr-9 py-2.5 rounded-xl glass-input text-white placeholder-zinc-500 text-xs font-mono focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/25 transition-all"
                aria-label="Search articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 p-1 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <RiCloseLine size={15} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Single-Row Topic Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 pb-5 mb-7 border-b border-white/10"
          role="tablist"
          aria-label="Filter articles by topic"
        >
          {topics.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTopic(topic)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-white text-zinc-950 font-semibold"
                    : "glass-pill text-zinc-300 hover:text-white hover:border-accent/40"
                }`}
              >
                <span>{topic}</span>
                <span className={`text-[10px] ${isActive ? "text-zinc-600" : "text-zinc-500"}`}>
                  {topicCounts[topic] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {(searchQuery || selectedTopic !== "All") && (
          <div className="flex items-center justify-between mb-4 text-xs font-mono text-zinc-400">
            <span>
              Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? "article" : "articles"}
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTopic("All");
              }}
              className="text-zinc-300 hover:text-accent underline cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        {filteredBlogs.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl glass-panel w-full max-w-md mx-auto">
            <RiArticleLine className="mx-auto text-3xl text-zinc-600 mb-3" />
            <p className="text-zinc-200 font-medium text-sm">No matching guides</p>
            <p className="text-zinc-500 text-xs font-mono mt-1">
              No results for &quot;{searchQuery}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTopic("All");
              }}
              className="mt-4 px-3.5 py-1.5 rounded-lg text-xs font-mono glass-pill hover:bg-white/[0.1] text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Lead Featured Guide */}
            {leadPost && (
              <Link
                to={`/blog/${leadPost.slug}/`}
                data-cursor-label="READ GUIDE ↗"
                className="group block rounded-2xl glass-panel-accent p-5 sm:p-7 hover:-translate-y-0.5 transition-all no-underline"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-accent/40 text-accent font-semibold uppercase tracking-wider text-[10px]">
                      Latest · {getTopicLabel(leadPost.category)}
                    </span>
                    <span className="text-zinc-400">{leadPost.publishedAt}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <RiTimeLine size={12} className="text-accent" />
                    <span>{leadPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight leading-snug mb-2">
                  {leadPost.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-3xl mb-4 line-clamp-2">
                  {leadPost.description}
                </p>

                <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-zinc-400">
                    {leadPost.tags?.slice(0, 3).join(" · ")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white group-hover:text-accent transition-colors">
                    <span>Read Guide</span>
                    <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            )}

            {/* Clean Divider Index Rows */}
            {indexPosts.length > 0 && (
              <div className="rounded-2xl glass-panel divide-y divide-white/10 overflow-hidden">
                {indexPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}/`}
                    className="group flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 sm:p-5 hover:bg-white/[0.04] transition-colors no-underline"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-1 text-[10px] font-mono">
                        <span className="uppercase tracking-wider text-accent font-semibold">
                          {getTopicLabel(post.category)}
                        </span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-400">{post.publishedAt}</span>
                        <span className="text-zinc-600">·</span>
                        <span className="inline-flex items-center gap-1 text-zinc-400">
                          <RiTimeLine size={11} />
                          <span>{post.readTime}</span>
                        </span>
                      </div>

                      <h2 className="text-sm sm:text-base font-bold text-zinc-100 group-hover:text-white transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-xs text-zinc-400 font-light line-clamp-1 mt-0.5">
                        {post.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 shrink-0">
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-zinc-300 group-hover:text-accent transition-colors whitespace-nowrap">
                        <span>Read</span>
                        <RiArrowRightLine className="text-xs group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
