import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, Folder } from "lucide-react";
import { ProjectCard, ProjectShowcase } from "../components/ui/project-showcase";
import { projects } from "../data/projects";

const Project = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("folders");
  const [selectedFolder, setSelectedFolder] = useState(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setViewMode("grid");
    setSelectedFolder(null);
  };

  return (
    <div
      id="projects"
      className="relative w-full min-h-screen flex flex-col items-center justify-start bg-transparent text-white pt-24 sm:pt-32 pb-16"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col">
        {/* Left-Aligned Projects Header + Folders / Grid Toggle */}
        <AnimatePresence mode="wait">
          {!(viewMode === "folders" && selectedFolder) && (
            <motion.div
              key="project-header"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-8 pb-5 border-b border-white/10"
            >
              <div className="max-w-2xl">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-2">
                  Portfolio · {projects.length} Projects
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-[0.96]">
                  Featured Work &amp; Projects
                </h1>
                <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed mt-3">
                  Websites, online stores, and web apps built from scratch for speed and mobile devices.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full glass-pill self-start lg:self-end shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode("folders")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono transition-all cursor-pointer ${
                    viewMode === "folders"
                      ? "bg-white text-zinc-950 font-semibold"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  <Folder className="w-3.5 h-3.5" />
                  <span>Folders</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("grid");
                    setSelectedFolder(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white text-zinc-950 font-semibold"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>All ({projects.length})</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Tabs shown only in Grid View so Folders stay clean */}
        {viewMode === "grid" && (
          <div
            className="flex flex-wrap items-center gap-1.5 mb-7"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-white text-zinc-950 font-semibold"
                      : "glass-pill text-zinc-300 hover:text-white hover:border-accent/40"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] ${isActive ? "text-zinc-600" : "text-zinc-500"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Default Folders View vs Flat Grid View */}
        {viewMode === "folders" ? (
          <div className="w-full">
            <ProjectShowcase
              selectedFolder={selectedFolder}
              setSelectedFolder={setSelectedFolder}
            />
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Project;
