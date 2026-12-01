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
    <div className="min-h-screen bg-transparent text-white pt-24 sm:pt-32 pb-16">
      <SEO project={project} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-3 text-xs font-mono mb-7">
          <Link
            to="/projects/"
            className="group inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <RiArrowLeftLine className="transition-transform group-hover:-translate-x-0.5" />
            <span>Projects</span>
          </Link>

          <span className="text-accent uppercase tracking-widest text-[11px] font-semibold truncate">
            {project.category}
          </span>
        </nav>

        {/* Split Case-Study Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-8">
          <div className="lg:col-span-7 min-w-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block mb-2">
              Case Study · {project.status || "Production"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[0.98] mb-3">
              {project.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-5 max-w-2xl">
              {project.description}
            </p>

            {project.link && (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-all active:scale-95"
                >
                  <span>Visit Live Website</span>
                  <RiExternalLinkLine className="text-sm" />
                </a>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 py-2.5 px-4 rounded-full glass-pill hover:border-accent/45 text-zinc-200 hover:text-white text-xs font-mono transition-all"
                >
                  <span>Build Similar</span>
                  <RiArrowRightLine className="text-xs text-accent" />
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-44 sm:h-52 rounded-2xl glass-elevated p-6 flex items-center justify-center overflow-hidden bg-[#06080b]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.09),transparent_68%)]"
              />
              <ProgressiveImage
                src={project.image}
                alt={project.title}
                className="relative z-10 w-full h-full flex items-center justify-center"
                imgClassName="max-h-32 sm:max-h-36 w-auto object-contain [mask-image:radial-gradient(circle_at_center,black_55%,transparent_98%)]"
              />
            </div>
          </div>
        </header>

        {/* Verified Lighthouse Audit Strip */}
        {lighthouseMetrics.length > 0 && (
          <div className="rounded-xl glass-surface-lite overflow-hidden mb-7">
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {lighthouseMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-3.5 sm:px-4 flex items-center justify-between gap-2 min-w-0 border-white/10 ${
                    idx < 2 ? "border-b sm:border-b-0" : ""
                  } ${idx % 2 === 0 ? "border-r" : "sm:border-r sm:last:border-r-0"}`}
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 truncate">
                    {metric.label}
                  </span>
                  <span className="text-sm sm:text-base font-mono font-bold text-emerald-300 shrink-0">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Problem, Solution & Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start mb-10">
          <div className="md:col-span-8 flex flex-col gap-4">
            <div className="p-5 sm:p-6 rounded-2xl glass-panel">
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-medium mb-2">
                The Problem
              </h2>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl glass-panel-accent border-l-2 border-l-accent/80">
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium mb-2">
                The Solution
              </h2>
              <p className="text-sm text-zinc-200 font-light leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="md:col-span-4 p-5 sm:p-6 rounded-2xl glass-panel space-y-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-medium block mb-3">
                Technologies Used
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

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">Status</span>
              <span className="text-zinc-200 font-medium">{project.status || "Live"}</span>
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
