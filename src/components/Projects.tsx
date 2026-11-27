import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import { projects, type ProjectItem } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';
import { ProjectPreview } from './ProjectPreview';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <FadeInSection
      id="projects"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Selected Projects
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            Some things I&apos;ve built while learning and experimenting with technology.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300"
            >
              <div className="aspect-[2936/1606] w-full overflow-hidden border-b border-zinc-200 bg-white">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain"
                  />
                ) : (
                  <ProjectPreview type={project.previewType} title={project.title} />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-zinc-500">
                  {project.category}
                </p>

                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-950">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#2D5A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-[13px] text-zinc-600">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="text-xs leading-relaxed text-zinc-500">
                    {project.techStack.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-medium">
                  <div className="flex items-center gap-4">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                        title="Repository link placeholder — click for project details"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repo (Placeholder)</span>
                      </button>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#2D5A88] transition-colors hover:text-[#1E4068] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-zinc-200 bg-white p-6 shadow-lg sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[2936/1606] w-full overflow-hidden rounded-md border border-zinc-200 bg-white">
              {selectedProject.imageUrl ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={`${selectedProject.title} preview`}
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-contain"
                />
              ) : (
                <ProjectPreview
                  type={selectedProject.previewType}
                  title={selectedProject.title}
                />
              )}
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-zinc-700">
              {selectedProject.description}
            </p>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <h4 className="text-sm font-semibold text-zinc-900">Key Features</h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                {selectedProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D5A88]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <h4 className="text-sm font-semibold text-zinc-900">
                Architecture &amp; Notes
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {selectedProject.architectureNote}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <h4 className="text-sm font-semibold text-zinc-900">Technology Stack</h4>
              <p className="mt-2 text-sm text-zinc-600">
                {selectedProject.techStack.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>{selectedProject.githubUrl}</span>
                  </a>
                ) : (
                  <span className="text-xs text-zinc-500">
                    GitHub Repository: Not available
                  </span>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2D5A88] underline decoration-[#2D5A88]/40 underline-offset-4 hover:decoration-[#2D5A88]"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </FadeInSection>
  );
};
