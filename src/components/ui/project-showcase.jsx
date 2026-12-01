import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProgressiveImage from "./ProgressiveImage";
import { RiFolder3Fill, RiArrowLeftLine, RiExternalLinkLine } from "react-icons/ri";
import { projects } from "../../data/projects";

export function ProjectCard({ project }) {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/projects/${project.id}/`);
    };

    return (
        <div
            onClick={handleCardClick}
            data-cursor-label="CASE STUDY ↗"
            className="group relative w-full h-full glass-surface-lite glass-panel-hover rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 cursor-pointer"
        >
            <div className="relative w-full h-36 sm:h-40 p-5 overflow-hidden bg-[#06080b] border-b border-white/10 flex items-center justify-center">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.06),transparent_68%)]"
                />
                <ProgressiveImage
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 w-full h-full flex items-center justify-center"
                    imgClassName="max-h-24 sm:max-h-28 w-auto object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)] transform transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute top-2.5 left-2.5 z-20 max-w-[54%] truncate px-2.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200 uppercase tracking-wider font-semibold">
                    {project.category}
                </span>

                {project.lighthouse?.perf && (
                    <span className="absolute top-2.5 right-2.5 z-20 shrink-0 px-2 py-0.5 rounded-md bg-emerald-950/80 backdrop-blur-md border border-emerald-400/30 text-[10px] font-mono text-emerald-300 font-semibold">
                        {project.lighthouse.perf}/100 Perf
                    </span>
                )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow">
                <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-zinc-100 transition-colors line-clamp-1">
                        {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                        {project.techStack.slice(0, 3).map((tech, idx) => (
                            <span
                                key={idx}
                                className={`${
                                    idx >= 2 ? "hidden sm:inline-flex" : "inline-flex"
                                } px-2 py-0.5 rounded glass-pill text-[10px] sm:text-xs font-mono text-zinc-300 whitespace-nowrap`}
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

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <Link
                        to={`/projects/${project.id}/`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-300 hover:text-white transition-colors group/link"
                    >
                        <span>Case Study</span>
                        <RiArrowLeftLine className="rotate-180 text-xs text-zinc-400 group-hover/link:text-accent group-hover/link:translate-x-1 transition-all" />
                    </Link>

                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg glass-pill hover:border-accent/40 text-zinc-200 hover:text-white text-xs font-mono font-medium transition-all"
                        >
                            <span>Live Demo</span>
                            <RiExternalLinkLine className="text-xs" />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export function ProjectShowcase({ selectedFolder: externalFolder, setSelectedFolder: setExternalFolder }) {
    const [internalFolder, setInternalFolder] = useState(null);
    const selectedFolder = externalFolder !== undefined ? externalFolder : internalFolder;
    const setSelectedFolder = setExternalFolder || setInternalFolder;

    const categories = Array.from(new Set(projects.map((p) => p.category)));

    const folders = categories.map((cat) => ({
        name: cat,
        projects: projects.filter((p) => p.category === cat),
    }));

    return (
        <div className="relative w-full h-auto">
            <AnimatePresence mode="wait">
                {!selectedFolder ? (
                    <motion.div
                        key="folders-view"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                        transition={{ duration: 0.35 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto relative z-10"
                    >
                        {folders.map((folder) => (
                            <motion.div
                                layoutId={`folder-container-${folder.name}`}
                                key={folder.name}
                                onClick={() => setSelectedFolder(folder)}
                                data-cursor-label="OPEN FOLDER ↗"
                                className="group relative cursor-pointer outline-none w-full"
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="relative w-full glass-panel glass-panel-hover rounded-2xl overflow-hidden group-hover:-translate-y-1">
                                    <div className="absolute top-0 left-6 w-20 h-0.5 bg-accent/80 group-hover:bg-accent rounded-b transition-colors z-10" />

                                        <div className="relative w-full h-28 overflow-hidden bg-[#06080b] border-b border-white/10">
                                            <div className="absolute inset-0 flex gap-1.5 p-2.5">
                                                {folder.projects.slice(0, 3).map((p) => (
                                                    <div
                                                        key={p.id}
                                                        className="relative flex-1 rounded-lg overflow-hidden border border-white/10 bg-[#06080b] flex items-center justify-center p-1.5 opacity-85 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <ProgressiveImage
                                                            src={p.image}
                                                            alt={p.title}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="w-full h-full flex items-center justify-center"
                                                            imgClassName="max-h-full max-w-full object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)]"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                    <div className="p-4 sm:p-5">
                                        <div className="flex items-center justify-between mb-2.5">
                                            <div className="w-8 h-8 rounded-lg glass-pill group-hover:border-accent/40 flex items-center justify-center text-zinc-300 group-hover:text-accent transition-colors">
                                                <RiFolder3Fill className="text-base" />
                                            </div>
                                            <span className="text-xs font-mono font-medium text-zinc-300 glass-pill px-2.5 py-0.5 rounded-full">
                                                {folder.projects.length} {folder.projects.length === 1 ? 'project' : 'projects'}
                                            </span>
                                        </div>

                                        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight mb-3 group-hover:text-zinc-100 transition-colors">
                                            {folder.name}
                                        </h2>

                                        <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                            <span className="text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                                                Explore Folder
                                            </span>
                                            <RiArrowLeftLine className="rotate-180 text-xs text-zinc-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        layoutId={`folder-container-${selectedFolder.name}`}
                        key="expanded-folder"
                        initial={{ opacity: 0, y: 15, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative glass-elevated rounded-2xl w-full max-w-6xl mx-auto overflow-hidden z-20"
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/45 to-transparent" />

                        <div className="relative z-30 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03]">
                            <motion.button
                                whileHover={{ x: -2 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => setSelectedFolder(null)}
                                className="group/btn inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass-pill hover:border-accent/40 hover:bg-white/[0.1] transition-all text-xs font-mono font-medium text-white cursor-pointer"
                            >
                                <RiArrowLeftLine className="text-zinc-400 group-hover/btn:text-accent group-hover/btn:-translate-x-0.5 transition-all text-sm" />
                                <span>All Categories</span>
                            </motion.button>

                            <div className="flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-accent/30 flex items-center justify-center text-accent">
                                    <RiFolder3Fill className="text-sm" />
                                </div>
                                <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                                    {selectedFolder.name}
                                </h2>
                                <span className="text-xs font-mono text-zinc-300 glass-pill px-2.5 py-0.5 rounded-full">
                                    {selectedFolder.projects.length} {selectedFolder.projects.length === 1 ? 'project' : 'projects'}
                                </span>
                            </div>
                        </div>

                        <div className="p-4 sm:p-6 md:p-8 relative z-20">
                            <div className={`grid gap-5 ${
                                selectedFolder.projects.length === 1
                                    ? 'grid-cols-1 max-w-sm mx-auto'
                                    : selectedFolder.projects.length === 2
                                        ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
                                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                            }`}>
                                <AnimatePresence>
                                    {selectedFolder.projects.map((project, idx) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: idx * 0.08,
                                                ease: [0.16, 1, 0.3, 1]
                                            }}
                                            key={project.id}
                                            className="h-full flex"
                                        >
                                            <ProjectCard project={project} />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
