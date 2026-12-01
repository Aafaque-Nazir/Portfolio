import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ProjectShowcase } from "../components/ui/project-showcase";
import { projects } from "../data/projects";

const Project = () => {
  const [selectedFolder, setSelectedFolder] = useState(null);

  return (
    <div id="projects" className="relative w-full min-h-screen flex flex-col items-center justify-start bg-transparent text-white pt-28 sm:pt-32 pb-16">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!selectedFolder && (
            <motion.div
              key="project-header"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="text-center mb-8 sm:mb-10 max-w-2xl mx-auto"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase mb-2.5">
                Featured Work &amp; Projects
              </h1>
              <p className="text-zinc-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
                A collection of web applications, e-commerce stores, and client websites built with modern frameworks and responsive design.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="w-full">
          <ProjectShowcase
            selectedFolder={selectedFolder}
            setSelectedFolder={setSelectedFolder}
          />
        </div>

        {!selectedFolder && (
          <nav
            aria-label="All Portfolio Case Studies"
            className="w-full mt-12 pt-8 border-t border-white/10"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
              All Case Studies ({projects.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/projects/${p.id}/`}
                    data-cursor-label="CASE STUDY ↗"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl glass-surface-lite hover:border-accent/40 hover:bg-white/[0.08] text-xs text-zinc-300 hover:text-white transition-all"
                  >
                    <span className="font-medium truncate">{p.title}</span>
                    <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                      {p.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
};

export default Project;
