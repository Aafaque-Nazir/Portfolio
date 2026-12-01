import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Globe,
  Layers,
  ShoppingCart,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import GlobalBackground from "../components/GlobalBackground";
import { SplitText } from "../components/ui/SplitText";
import Magnetic from "../components/ui/Magnetic";
import VelocityTicker from "../components/ui/VelocityTicker";
import { projects } from "../data/projects";
import { blogsMeta } from "../data/blogs-meta";
import FAQ from "../components/ui/FAQ";

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const Home = () => {
  const navigate = useNavigate();
  const [istTime, setIstTime] = useState("--:--:--");
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const featuredProjects = projects.slice(0, 3);
  const spotlightProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1);
  const activeFrame = featuredProjects[activeFrameIdx] || spotlightProject;

  const serviceRows = [
    {
      title: "Websites",
      tag: "Primary Focus",
      plan: "Websites",
      icon: Globe,
      highlight: true,
      description:
        "Clean, modern landing pages and business websites built to look sharp, load fast, and convert mobile visitors.",
    },
    {
      title: "Web Applications",
      tag: "Full-Stack",
      plan: "Custom Web Applications",
      icon: Layers,
      highlight: false,
      description:
        "Custom full-stack web apps, admin dashboards, and client portals with PostgreSQL databases and auth.",
    },
    {
      title: "E-Commerce Stores",
      tag: "Online Stores",
      plan: "Custom Online Stores",
      icon: ShoppingCart,
      highlight: false,
      description:
        "Fast online storefronts with instant catalog search, cart state, and smooth checkout or WhatsApp ordering.",
    },
  ];

  return (
    <div className="relative z-10 w-full min-h-screen bg-transparent">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION (Split Editorial + Interactive Work-in-Frame + WebGL Shader)
      ────────────────────────────────────────────────────────────── */}
      <section
        id="home"
        aria-label="Hero — Aafaque Nazir, Web Developer"
        className="relative min-h-[calc(100svh-1rem)] flex flex-col justify-center text-white overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
      >
        <GlobalBackground />

        {/* Smooth vignette seam from WebGL hero into page ambient backdrop */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent to-[#050608] z-[1]" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full"
          >
            {/* Left Editorial Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left min-w-0">
              {/* Coordinate & Live Time Strip */}
              <div className="mb-4 sm:mb-5">
                <span className="inline-flex items-center px-3 py-1 rounded-full glass-elevated text-[11px] font-mono text-zinc-300 tabular-nums max-w-full">
                  <span className="truncate">Navi Mumbai, IN · {istTime} IST</span>
                </span>
              </div>

              {/* Monumental Display Headline */}
              <div className="relative mb-3">
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[5.75rem] xl:text-[6.25rem] font-black tracking-tighter text-white leading-[0.86]">
                  <span className="block text-white">AAFAQUE</span>
                  <span className="block mt-1.5 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                    NAZIR
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <div className="mb-4 font-mono max-w-2xl">
                <SplitText
                  type="words"
                  delay={0}
                  className="text-accent text-xs sm:text-sm tracking-[0.18em] uppercase font-mono font-semibold"
                >
                  WEB DEVELOPER — REACT · NEXT.JS · FULL-STACK
                </SplitText>
              </div>

              {/* Value Statement */}
              <div className="max-w-xl mb-6 sm:mb-7">
                <p className="text-zinc-200 text-sm sm:text-base md:text-lg leading-relaxed font-light border-l-2 border-accent pl-4">
                  I build fast, responsive websites, e-commerce stores, and full-stack web applications for businesses in India and worldwide.
                </p>
              </div>

              {/* Magnetic Primary CTA + Liquid Glass Pills */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Magnetic>
                  <Link
                    to="/contact/"
                    className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs uppercase tracking-wider rounded-full transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_8px_28px_rgba(255,255,255,0.16)] active:scale-95"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => document.getElementById("featured-work")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-full glass-elevated hover:border-accent/45 text-zinc-100 hover:text-white text-xs font-mono tracking-wider transition-all duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 active:scale-95 cursor-pointer"
                >
                  <span>View Projects</span>
                  <span className="text-accent">↓</span>
                </button>

                <a
                  href="https://github.com/Aafaque-Nazir"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-elevated hover:border-accent/45 text-zinc-300 hover:text-white transition-all flex items-center justify-center shrink-0 active:scale-95"
                >
                  <FaGithub className="text-base sm:text-lg" />
                </a>
              </div>
            </div>

            {/* Right Work-in-Frame Interactive Preview (5 cols) */}
            {activeFrame && (
              <div className="lg:col-span-5 min-w-0">
                <div className="relative rounded-2xl glass-elevated overflow-hidden">
                  <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent/60 to-transparent pointer-events-none" />

                  {/* Frame Header + Switcher */}
                  <div className="px-3.5 sm:px-4 py-2.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400">
                      Featured Build · 0{activeFrameIdx + 1}
                    </span>
                    <div className="flex items-center gap-1" role="tablist" aria-label="Featured build preview switcher">
                      {featuredProjects.map((proj, idx) => {
                        const isCurrent = idx === activeFrameIdx;
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Preview ${proj.title}`}
                            onClick={() => setActiveFrameIdx(idx)}
                            className={`px-2 py-0.5 rounded-md font-mono text-[10px] transition-all cursor-pointer ${
                              isCurrent
                                ? "bg-amber-500/20 text-accent border border-accent/45 font-semibold"
                                : "text-zinc-400 hover:text-zinc-200 border border-transparent hover:bg-white/[0.05]"
                            }`}
                          >
                            0{idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Build Showcase Stage */}
                  <div
                    onClick={() => navigate(`/projects/${activeFrame.id}/`)}
                    data-cursor-label="CASE STUDY ↗"
                    className="group/frame relative h-40 sm:h-44 p-5 overflow-hidden bg-[#06080b] cursor-pointer flex items-center justify-center"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.08),transparent_68%)]"
                    />
                    <motion.img
                      key={activeFrame.id}
                      src={activeFrame.image}
                      alt={activeFrame.title}
                      loading="eager"
                      decoding="async"
                      width="320"
                      height="320"
                      initial={{ opacity: 0.35, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 max-h-28 sm:max-h-32 w-auto object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)] transition-transform duration-500 group-hover/frame:scale-105"
                    />
                    {activeFrame.lighthouse?.perf && (
                      <span className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-md bg-emerald-950/85 backdrop-blur-md border border-emerald-400/30 text-[10px] font-mono text-emerald-300 font-semibold">
                        {activeFrame.lighthouse.perf}/100 Lighthouse
                      </span>
                    )}
                  </div>

                  {/* Frame Footer Caption */}
                  <Link
                    to={`/projects/${activeFrame.id}/`}
                    data-cursor-label="VIEW PROJECT ↗"
                    className="group p-3.5 sm:p-4 border-t border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-accent truncate">
                        {activeFrame.category}
                      </span>
                      <p className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                        {activeFrame.title}
                      </p>
                      <p className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
                        {activeFrame.techStack.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full glass-pill group-hover:border-accent/45 text-zinc-300 group-hover:text-accent flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>

          {/* Compact Architectural Hairline Telemetry Strip */}
          <div className="mt-7 lg:mt-10 rounded-xl glass-surface-lite overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => document.getElementById("featured-work")?.scrollIntoView({ behavior: "smooth" })}
                className="border-r border-b lg:border-b-0 border-white/10 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="text-base sm:text-lg font-black font-mono text-white tracking-tight">
                  {projects.length}<span className="text-accent">+</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 text-right">
                  Shipped Builds
                </span>
              </button>

              <div className="border-b lg:border-b-0 lg:border-r border-white/10 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2">
                <span className="text-base sm:text-lg font-black font-mono text-white tracking-tight">
                  <span className="text-accent">&lt;</span>1s
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 text-right">
                  First Paint
                </span>
              </div>

              <div className="border-r border-white/10 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2 min-w-0">
                <span className="text-xs sm:text-sm font-bold font-mono text-white tracking-tight truncate">
                  React &amp; Next.js
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 shrink-0 hidden sm:inline">
                  Core Stack
                </span>
              </div>

              <Link
                to="/contact/"
                className="group px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2 hover:bg-white/[0.06] transition-colors"
              >
                <span className="text-xs font-mono font-semibold text-white truncate">
                  Open for Work
                </span>
                <span className="text-xs font-mono text-accent group-hover:translate-x-0.5 transition-transform shrink-0">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Velocity Stack Ticker Strip */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <VelocityTicker />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ABOUT ME
      ────────────────────────────────────────────────────────────── */}
      <section id="about-teaser" className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-7">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
              About Me
            </h2>
            <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed mb-3">
              I am a web developer with a strong focus on modern frontend technologies like React, Next.js, and Tailwind CSS. I care deeply about writing clean, maintainable code and building interfaces that are fast, accessible, and easy to use.
            </p>
            <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed mb-5">
              Whether building an entire application from scratch or polishing user interactions, I focus on delivering solid, reliable results.
            </p>
            <Link
              to="/about/"
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-200 hover:text-accent transition-colors"
            >
              <span>Read my full background and approach →</span>
            </Link>
          </div>

          <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl glass-panel space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl glass-pill flex items-center justify-center text-white font-bold text-base font-mono">
                AN
              </div>
              <div>
                <p className="text-base font-bold text-white">Aafaque Nazir</p>
                <p className="text-xs font-mono text-zinc-400">Web Developer &amp; Frontend Engineer</p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono text-zinc-300">
              <div className="flex justify-between gap-3 flex-wrap">
                <span className="text-zinc-500">Location:</span>
                <span>Navi Mumbai, India</span>
              </div>
              <div className="flex justify-between gap-3 flex-wrap">
                <span className="text-zinc-500">Focus:</span>
                <span className="text-white font-medium">Frontend &amp; Full-Stack</span>
              </div>
              <div className="flex justify-between gap-3 flex-wrap">
                <span className="text-zinc-500">Experience:</span>
                <span>Self-Driven Builder</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. FEATURED PROJECTS (Spotlight Bento + Lighthouse Metrics + 2-Card Split)
      ────────────────────────────────────────────────────────────── */}
      <section id="featured-work" className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-xl mt-1.5 font-light">
              A selection of web apps and sites I&apos;ve built, focusing on speed, responsiveness, and clean user experience.
            </p>
          </div>

          <Link
            to="/projects/"
            className="group inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors self-start sm:self-end"
          >
            <span>View All ({projects.length}) Projects</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:text-accent transition-all" />
          </Link>
        </div>

        {/* Spotlight Horizontal Bento Card */}
        {spotlightProject && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            onClick={() => navigate(`/projects/${spotlightProject.id}/`)}
            data-cursor-label="CASE STUDY ↗"
            className="group relative grid grid-cols-1 lg:grid-cols-12 glass-panel glass-panel-hover rounded-2xl overflow-hidden mb-5 cursor-pointer hover:-translate-y-0.5"
          >
            <div className="lg:col-span-4 relative h-40 lg:h-auto lg:min-h-[210px] p-6 overflow-hidden bg-[#06080b] border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.08),transparent_68%)]"
              />
              <img
                src={spotlightProject.image}
                alt={spotlightProject.title}
                loading="lazy"
                decoding="async"
                width="320"
                height="320"
                className="relative z-10 max-h-28 sm:max-h-32 w-auto object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)] transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 z-20 max-w-[calc(100%-24px)] truncate px-2.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-accent uppercase tracking-wider font-semibold">
                Spotlight · {spotlightProject.category}
              </span>
            </div>

            <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {spotlightProject.title}
                  </h3>

                  {spotlightProject.lighthouse && (
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                      <span className="px-2 py-0.5 rounded-md glass-pill text-emerald-300 font-semibold whitespace-nowrap">
                        {spotlightProject.lighthouse.perf}/100 Perf
                      </span>
                      <span className="px-2 py-0.5 rounded-md glass-pill text-zinc-200 hidden sm:inline whitespace-nowrap">
                        {spotlightProject.lighthouse.access} Access
                      </span>
                      <span className="px-2 py-0.5 rounded-md glass-pill text-accent whitespace-nowrap">
                        {spotlightProject.lighthouse.seo} SEO
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5 line-clamp-2 max-w-2xl">
                  {spotlightProject.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  {spotlightProject.techStack.map((tech, idx) => (
                    <span
                      key={tech}
                      className={`${
                        idx >= 3 ? "hidden sm:inline-flex" : "inline-flex"
                      } px-2 py-0.5 sm:px-2.5 rounded glass-pill text-[10px] sm:text-[11px] font-mono text-zinc-300 whitespace-nowrap`}
                    >
                      {tech}
                    </span>
                  ))}
                  {spotlightProject.techStack.length > 3 && (
                    <span className="inline-flex sm:hidden px-2 py-0.5 rounded bg-white/[0.03] border border-white/10 text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                      +{spotlightProject.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  to={`/projects/${spotlightProject.id}/`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-200 hover:text-accent transition-colors group/link"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>

                {spotlightProject.link && (
                  <a
                    href={spotlightProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-mono font-semibold transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Secondary 2-Card Compact Split Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {secondaryProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => navigate(`/projects/${project.id}/`)}
              data-cursor-label="CASE STUDY ↗"
              className="group relative flex flex-col sm:flex-row glass-panel glass-panel-hover rounded-2xl overflow-hidden hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="relative sm:w-40 md:w-36 lg:w-44 h-36 sm:h-auto shrink-0 p-4 overflow-hidden bg-[#06080b] border-b sm:border-b-0 sm:border-r border-white/10 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.06),transparent_68%)]"
                />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  width="240"
                  height="240"
                  className="relative z-10 max-h-20 sm:max-h-24 w-auto object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)] transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider font-semibold truncate">
                      {project.category}
                    </span>
                    {project.lighthouse?.perf && (
                      <span className="px-2 py-0.5 rounded bg-emerald-950/75 border border-emerald-400/25 text-[10px] font-mono text-emerald-300 font-semibold shrink-0">
                        {project.lighthouse.perf}/100
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white truncate transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-1 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 mt-3">
                    {project.techStack.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tech}
                        className={`${
                          tIdx >= 2 ? "hidden sm:inline-flex" : "inline-flex"
                        } px-2 py-0.5 rounded glass-pill text-[10px] font-mono text-zinc-300 whitespace-nowrap`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 2 && (
                      <span className="inline-flex sm:hidden px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/10 text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                        +{project.techStack.length - 2}
                      </span>
                    )}
                    {project.techStack.length > 3 && (
                      <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/10 text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/projects/${project.id}/`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-300 hover:text-white transition-colors group/link"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3 text-zinc-400 group-hover/link:text-accent group-hover/link:translate-x-1 transition-all" />
                  </Link>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg glass-pill hover:border-accent/40 text-zinc-200 hover:text-white text-[11px] font-mono font-medium transition-all shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Archive Banner */}
        <div className="p-5 md:p-6 rounded-2xl glass-panel flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Want to see more work?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 font-light">
              Explore the complete list of {projects.length} projects including e-commerce, web apps, and landing pages.
            </p>
          </div>
          <Link
            to="/projects/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-all shrink-0 active:scale-95"
          >
            <span>All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. WHAT I DO (Editorial 5+7 Split)
      ────────────────────────────────────────────────────────────── */}
      <section id="services-preview" className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-2">
              Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
              What I Do
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed mb-6">
              From sharp business websites to full-stack web apps and digital storefronts — built cleanly from scratch without bloated templates.
            </p>
            <Link
              to="/services/"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-pill hover:border-accent/45 text-xs font-mono font-medium text-zinc-200 hover:text-white transition-all"
            >
              <span>View All Services &amp; Process</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:text-accent transition-all" />
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            {serviceRows.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  onClick={() => navigate("/services/", { state: { plan: service.plan } })}
                  className={`group p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:-translate-y-0.5 ${
                    service.highlight ? "glass-panel-accent" : "glass-panel glass-panel-hover"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        service.highlight
                          ? "bg-amber-500/15 border-accent/35 text-accent"
                          : "glass-pill text-zinc-300 group-hover:text-accent"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {service.title}
                        </h3>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${
                            service.highlight
                              ? "bg-amber-500/15 border-accent/35 text-accent font-semibold"
                              : "glass-pill text-zinc-400"
                          }`}
                        >
                          {service.tag}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 font-light leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/services/"
                    state={{ plan: service.plan }}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-300 group-hover:text-white shrink-0 self-end sm:self-center"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. LATEST ENGINEERING GUIDES (Editorial Row Index)
      ────────────────────────────────────────────────────────────── */}
      <section id="latest-guides" className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
              Latest Guides
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-xl mt-1.5 font-light">
              Practical articles on React, Next.js performance, databases, and building fast web applications.
            </p>
          </div>

          <Link
            to="/blog/"
            className="group inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors self-start sm:self-end"
          >
            <span>View All ({blogsMeta.length}) Articles</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:text-accent transition-all" />
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {blogsMeta.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}/`}
              className="group p-5 rounded-2xl glass-panel glass-panel-hover flex flex-col md:flex-row md:items-center justify-between gap-4 hover:-translate-y-0.5"
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5 text-[11px] font-mono">
                  <span className="uppercase tracking-wider text-accent font-semibold">
                    {post.category}
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{post.publishedAt}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{post.readTime}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-zinc-100 transition-colors leading-snug mb-1">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-light line-clamp-1">
                  {post.description}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-300 group-hover:text-white shrink-0">
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. COMMON QUESTIONS (FAQ)
      ────────────────────────────────────────────────────────────── */}
      <section id="faq-section" className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 border-t border-white/10">
        <FAQ />
      </section>
    </div>
  );
};

export default Home;
