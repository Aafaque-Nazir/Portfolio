import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import SEO from "../components/SEO";
import { RiArrowLeftLine, RiExternalLinkLine, RiArrowRightLine } from "react-icons/ri";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProject = projects.find((p) => p.id === parseInt(id, 10));
    if (foundProject) {
      setProject(foundProject);
    } else {
      navigate("/projects/");
    }
  }, [id, navigate]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const lighthouseMetrics = project.lighthouse
    ? [
        { label: "Performance", value: project.lighthouse.perf },
        { label: "Accessibility", value: project.lighthouse.access },
        { label: "SEO", value: project.lighthouse.seo },
        { label: "Best Practices", value: project.lighthouse.bp },
      ]
    : [];

  return (
    <div className="min-h-screen bg-transparent text-white pt-28 sm:pt-32 pb-16">
      <SEO project={project} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center justify-between text-xs font-mono mb-6">
          <Link
            to="/projects/"
            className="group inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <RiArrowLeftLine className="transition-transform group-hover:-translate-x-0.5" />
            <span>Projects</span>
          </Link>

          <span className="text-accent uppercase tracking-widest text-[11px] font-semibold">
            {project.category}
          </span>
        </nav>

        <header className="mb-8 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight mb-2.5">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Verified Lighthouse Audit Strip */}
        {lighthouseMetrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
            {lighthouseMetrics.map((metric) => (
              <div key={metric.label} className="p-3 sm:p-3.5 rounded-xl glass-panel flex items-center justify-between gap-2 min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 truncate">
                  {metric.label}
                </span>
                <span className="text-sm sm:text-base font-mono font-bold text-emerald-300 shrink-0">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start mb-10">
          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="p-5 rounded-xl glass-panel">
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-medium mb-2">
                The Problem
              </h2>
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl glass-panel-accent border-l-2 border-l-accent/80">
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium mb-2">
                The Solution
              </h2>
              <p className="text-sm text-zinc-200 font-normal leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl glass-panel p-3 flex items-center justify-center overflow-hidden">
              <ProgressiveImage
                src={project.image}
                alt={project.title}
                className="w-full h-40 rounded-lg bg-black/45"
                imgClassName="w-full h-full object-contain"
              />
            </div>

            <div className="p-5 rounded-xl glass-panel space-y-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-medium block mb-2.5">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md glass-pill text-xs font-mono text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.link && (
                <div className="pt-2 border-t border-white/10">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Visit Live Website</span>
                    <RiExternalLinkLine className="text-sm" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs font-mono">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}/`}
              className="group inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2 rounded-lg glass-panel glass-panel-hover text-zinc-300 hover:text-white"
            >
              <span className="flex items-center gap-1.5 min-w-0 flex-1">
                <RiArrowLeftLine className="text-zinc-400 group-hover:text-accent transition-transform group-hover:-translate-x-0.5 shrink-0" />
                <span className="text-zinc-500 font-normal shrink-0">Prev:</span>
                <span className="font-medium text-zinc-200 group-hover:text-white truncate sm:max-w-[180px]">
                  {prevProject.title}
                </span>
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          <Link
            to="/projects/"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg glass-panel glass-panel-hover text-zinc-300 hover:text-white text-center shrink-0"
          >
            All Projects
          </Link>

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}/`}
              className="group inline-flex items-center justify-between sm:justify-end gap-2 px-3.5 py-2 rounded-lg glass-panel glass-panel-hover text-zinc-300 hover:text-white"
            >
              <span className="flex items-center gap-1.5 min-w-0 flex-1 sm:justify-end">
                <span className="text-zinc-500 font-normal shrink-0">Next:</span>
                <span className="font-medium text-zinc-200 group-hover:text-white truncate sm:max-w-[180px]">
                  {nextProject.title}
                </span>
                <RiArrowRightLine className="text-zinc-400 group-hover:text-accent transition-transform group-hover:translate-x-0.5 shrink-0" />
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </footer>
      </div>
    </div>
  );
};

export default ProjectDetails;
