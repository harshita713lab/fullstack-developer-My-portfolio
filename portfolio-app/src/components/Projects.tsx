import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import type { Project } from '../types/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

interface ProjectCardProps {
  project: Project;
  isFullRowSpan?: boolean;
  onOpenStory: (project: Project) => void;
}

function ProjectCard({ project, isFullRowSpan = false, onOpenStory }: ProjectCardProps) {
  return (
    <article
      onClick={() => onOpenStory(project)}
      className={`card-tone-a editorial-card rounded-2xl p-5 sm:p-6 cursor-pointer flex flex-col justify-between min-w-0 ${
        isFullRowSpan ? 'md:col-span-2' : ''
      }`}
    >
      <div className={isFullRowSpan ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center' : ''}>
        <div className={isFullRowSpan ? 'lg:col-span-5 min-w-0' : 'min-w-0'}>
          {/* Top Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-sky-500/25 bg-sky-500/10 text-[var(--accent-cyan)]">
              {project.metaTag}
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">{project.date}</span>
          </div>

          {/* Stylized Miniature Window Header */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 mb-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <span className="font-mono-code text-[10px] tracking-wider uppercase text-[var(--text-muted)] truncate">
                {project.windowLabel}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2" aria-hidden="true">
              <div className="h-1.5 rounded-full bg-sky-400/80" />
              <div className="h-1.5 rounded-full bg-amber-400/80" />
              <div className="h-1.5 rounded-full bg-emerald-400/80" />
            </div>
          </div>

          <h3 className="font-display-sans text-lg sm:text-xl font-bold text-[var(--text-main)] mb-3 leading-snug">
            {project.title}
          </h3>
        </div>

        <div className={isFullRowSpan ? 'lg:col-span-7 min-w-0' : 'min-w-0'}>
          {/* Structured Problem / Build / Outcome */}
          <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
            <p>
              <span className="font-mono-code text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-500/10 text-[var(--accent-rose)] mr-1.5">
                Problem
              </span>
              {project.problem}
            </p>
            <p>
              <span className="font-mono-code text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-500/10 text-[var(--accent-cyan)] mr-1.5">
                Build
              </span>
              {project.build}
            </p>
            <p>
              <span className="font-mono-code text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-[var(--accent-emerald)] mr-1.5">
                Outcome
              </span>
              {project.outcome}
            </p>
          </div>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenStory(project);
          }}
          className="text-xs font-semibold text-[var(--accent-cyan)] hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          Read Architecture &amp; Story →
        </button>

        <div className="flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-mono-code text-[11px] font-medium text-[var(--accent-cyan)] hover:underline"
            >
              Live Demo ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-mono-code text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="section-tone-b py-16 sm:py-22">
      <ParticleCanvas variant="diamonds" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <p className="section-eyebrow mb-3">01 // Engineering Case Studies</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Featured <span className="font-serif-editorial gradient-cool-warm">Projects</span> &amp; Systems
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Production builds and hackathon systems engineered with clear architecture, typed interfaces, and measurable outcomes. Click any card to inspect the full technical breakdown.
          </p>
        </div>

        {/* 1+2 Showcase Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              isFullRowSpan={projects.length % 2 === 1 && idx === 0}
              onOpenStory={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={handleClose}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(94vw,54rem)] max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-tone-a)] p-0 text-[var(--text-main)] shadow-2xl"
      >
        {selectedProject && (
          <article className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="btn-outline-editorial text-xs px-3.5 py-2 cursor-pointer"
              >
                ← Back to Portfolio
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-cool text-xs px-4 py-2"
                  >
                    Live Demo ↗
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-editorial text-xs px-4 py-2"
                  >
                    GitHub Source ↗
                  </a>
                )}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-sky-500/25 bg-sky-500/10 text-[var(--accent-cyan)]">
                  {selectedProject.metaTag}
                </span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">{selectedProject.date}</span>
              </div>
              <h1 id="case-study-title" className="font-display-sans text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
                {selectedProject.title}
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="card-tone-b rounded-xl p-4">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--accent-cyan)] mb-1">
                  Frontend Layer
                </p>
                <p className="text-xs font-medium text-[var(--text-main)]">{selectedProject.architecture.frontend}</p>
              </div>
              <div className="card-tone-b rounded-xl p-4">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--accent-amber)] mb-1">
                  Logic &amp; API
                </p>
                <p className="text-xs font-medium text-[var(--text-main)]">{selectedProject.architecture.logicApi}</p>
              </div>
              <div className="card-tone-b rounded-xl p-4">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--accent-emerald)] mb-1">
                  Data &amp; Infra
                </p>
                <p className="text-xs font-medium text-[var(--text-main)]">{selectedProject.architecture.dataInfra}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card-tone-b rounded-xl p-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-cyan)] mb-1.5">
                  01. The Problem
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedProject.problem}</p>
              </div>

              <div className="card-tone-b rounded-xl p-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-indigo)] mb-1.5">
                  02. Build &amp; Tech Stack
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">{selectedProject.build}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card-tone-b rounded-xl p-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-amber)] mb-1.5">
                  03. Challenges &amp; Fixes
                </p>
                <h2 className="font-display-sans text-lg font-bold text-[var(--text-main)] mb-1.5">
                  Key Bottlenecks Solved
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedProject.challenges}</p>
              </div>

              <div className="card-tone-b rounded-xl p-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-emerald)] mb-1.5">
                  04. Key Highlights
                </p>
                <h2 className="font-display-sans text-lg font-bold text-[var(--text-main)] mb-3">
                  Outcomes &amp; Recognition
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3 text-xs text-[var(--text-secondary)]"
                    >
                      <span className="text-[var(--accent-emerald)] font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
