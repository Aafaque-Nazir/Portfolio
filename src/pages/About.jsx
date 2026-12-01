import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Database, Gauge, Smartphone, FileText } from "lucide-react";
import { projects } from "../data/projects";
import FAQ from "../components/ui/FAQ";

const engineeringAreas = [
  {
    index: "01",
    title: "Frontend (React & Next.js)",
    desc: "Clean, fast interfaces with React 19, Next.js 15, TypeScript, and Tailwind CSS.",
    icon: Code2,
  },
  {
    index: "02",
    title: "Backend & Databases",
    desc: "PostgreSQL databases, user login, APIs, and live data updates with Supabase.",
    icon: Database,
  },
  {
    index: "03",
    title: "Mobile & Responsive Design",
    desc: "Layouts checked across phones, tablets, and desktop screens so nothing breaks or overflows.",
    icon: Smartphone,
  },
  {
    index: "04",
    title: "Speed & SEO",
    desc: "Pre-rendered pages, clean meta tags, optimized images, and fast page loads.",
    icon: Gauge,
  },
];

const About = () => {
  return (
    <section
      id="about"
      aria-label="About Aafaque Nazir — Full-Stack Web Developer"
      className="relative w-full min-h-[100svh] flex flex-col justify-start items-center bg-transparent pt-24 sm:pt-32 pb-16"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-start">
        {/* Header + Quick Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-2">
              About Me
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-[0.96]"
            >
              Aafaque Nazir
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed mt-3"
            >
              Web developer in Navi Mumbai, India — designing and building fast websites, online stores, and full-stack web apps from scratch.
            </motion.p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/contact/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-all active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="/Aafaque_Nazir_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill hover:border-accent/45 text-zinc-200 hover:text-white text-xs font-mono transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* 12-Col Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">
          {/* Background & Metrics */}
          <div className="lg:col-span-6 rounded-2xl glass-panel p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-7 h-[1.5px] bg-accent rounded-full" />
                <h2 className="text-[11px] font-mono text-zinc-400 tracking-[0.2em] uppercase font-semibold">
                  Background
                </h2>
              </div>

              <p className="text-base sm:text-lg text-zinc-100 font-light leading-relaxed mb-4">
                <span className="text-white font-semibold">Full-Stack Web Developer</span> focused on{" "}
                <span className="text-white underline decoration-accent/55 underline-offset-8">
                  clean code &amp; fast websites
                </span>
                .
              </p>

              <p className="text-sm text-zinc-300 leading-relaxed font-light mb-4">
                I build websites and web apps from scratch using{" "}
                <span className="text-white font-normal">React, Next.js, TypeScript, and PostgreSQL</span> — skipping slow page builders and unnecessary bloat.
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light mb-5">
                Based in Navi Mumbai and working with clients across Mumbai, India, and worldwide. Every project is built to load fast, work smoothly on mobile phones, and stay easy to update.
              </p>
            </div>

            <div className="rounded-xl glass-surface-lite overflow-hidden">
              <div className="grid grid-cols-3 divide-x divide-white/10">
                <div className="p-3 sm:p-3.5 min-w-0">
                  <span className="block text-lg sm:text-xl font-black text-white font-mono tracking-tight">
                    {projects.length}<span className="text-accent">+</span>
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider truncate mt-0.5">
                    Projects
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 min-w-0">
                  <span className="block text-lg sm:text-xl font-black text-white font-mono tracking-tight">
                    <span className="text-accent">&lt;</span>1s
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider truncate mt-0.5">
                    Page Load
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 min-w-0">
                  <span className="block text-lg sm:text-xl font-black text-white font-mono tracking-tight">
                    IN
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider truncate mt-0.5">
                    Navi Mumbai
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Row Index */}
          <div className="lg:col-span-6 rounded-2xl glass-panel p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-[1.5px] bg-accent rounded-full" />
              <h2 className="text-[11px] font-mono text-zinc-400 tracking-[0.2em] uppercase font-semibold">
                What I Focus On
              </h2>
            </div>

            <div className="divide-y divide-white/10">
              {engineeringAreas.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.index} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5 group">
                    <div className="w-8 h-8 rounded-lg glass-pill group-hover:border-accent/40 flex items-center justify-center text-zinc-300 group-hover:text-accent transition-colors shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-accent font-semibold">
                          {item.index}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="w-full border-t border-white/10 pt-10">
          <FAQ />
        </div>
      </div>
    </section>
  );
};

export default About;
