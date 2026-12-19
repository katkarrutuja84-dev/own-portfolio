import { useState } from 'react';
import { ArrowUpRight, Github, Edit3, Info } from 'lucide-react';
import { ProjectItem } from '../types';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProjectNodeArt } from './ProjectFallbackArt';
import { safeExternalUrl } from '../utils/fileHelpers';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenEditor: (tab?: string) => void;
}

export function ProjectsSection({ projects, onOpenEditor }: ProjectsSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [notice, setNotice] = useState<string | null>(null);

  const handleMissingLink = (label: string, projectTitle: string) => {
    setNotice(
      `"${projectTitle}" does not have a ${label} URL yet. Click Edit Projects to add your real link.`
    );
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#070708] border-b border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
              04. Projects
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Selected Work &amp; Project Slots
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl">
              These three cards are clearly labelled editable placeholders ready for your real builds, screenshots, and repository links.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEditor('projects')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Edit Projects</span>
          </button>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 px-4 py-3 rounded-sm bg-[#161210] border border-[#FF5A1F]/40 text-sm text-zinc-200"
          >
            <span className="flex items-center gap-2.5">
              <Info className="w-4 h-4 text-[#FF5A1F] shrink-0" aria-hidden="true" />
              <span>{notice}</span>
            </span>
            <button
              type="button"
              onClick={() => onOpenEditor('projects')}
              className="text-xs font-semibold text-[#FF5A1F] hover:underline whitespace-nowrap cursor-pointer"
            >
              Add URL
            </button>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const githubHref = safeExternalUrl(project.githubUrl);
            const demoHref = safeExternalUrl(project.liveDemoUrl);

            return (
              <article
                key={project.id}
                className="group rounded-xl overflow-hidden bg-[#101014] border border-white/[0.09] hover:border-[#FF5A1F]/55 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C0C0F] border-b border-white/[0.07]">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview thumbnail`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <ProjectNodeArt title={project.title} />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070708]/75 via-transparent to-transparent"
                  />
                  <span className="absolute top-3.5 left-4 font-mono-tabular text-xs text-zinc-300 drop-shadow">
                    0{index + 1}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#FF5A1F] font-medium">
                    {project.label}
                    {project.isPlaceholder ? ' · Editable' : ''}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Unboxed clean typographic tech list (zero pills) */}
                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-300 font-mono-tabular">
                    {project.technologies.map((tech, idx) => (
                      <span key={`${tech}-${idx}`} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-3">
                    {githubHref ? (
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#17171C] border border-white/15 hover:border-[#FF5A1F] rounded-sm transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleMissingLink('GitHub', project.title)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#17171C] border border-white/15 hover:border-[#FF5A1F] rounded-sm transition-colors cursor-pointer"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </button>
                    )}

                    {demoHref ? (
                      <a
                        href={demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleMissingLink('Live Demo', project.title)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
