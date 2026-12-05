import { ArrowUpRight, Expand, FolderGit2, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';

function ProjectVisual({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onInspect(project)}
      aria-label={`Inspect ${project.title} project preview`}
      className="group relative block w-full overflow-hidden border border-[#2C211A] bg-[#13110F] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14100D]">
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_35%_30%,#3B1E10_0%,#14100D_70%)] p-6 text-center">
            <span className="font-mono text-xs tabular-nums text-[#EA8C3A]">
              FRAME {project.frameNumber}
            </span>
            <p className="mt-2 text-lg font-semibold text-[#F4EDE4]">
              {project.title}
            </p>
          </div>
        )}

        {/* Subtle Dark Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/65 via-transparent to-transparent"
        />

        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#0A0908]/85 px-3 py-1.5 text-xs font-medium text-[#F4EDE4] backdrop-blur-xs transition-colors group-hover:bg-[#E66A2C] group-hover:text-[#0A0908]">
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inspect Frame</span>
        </span>
      </div>
    </button>
  );
}

function ProjectMetaAndActions({
  project,
  onInspect,
  pendingRepoNoticeId,
  onRepoAction,
}: {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
  pendingRepoNoticeId: string | null;
  onRepoAction: (project: ProjectItem) => void;
}) {
  const isNoticeOpen = pendingRepoNoticeId === project.id;

  return (
    <div className="flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs tabular-nums tracking-wider text-[#EA8C3A]">
            FRAME {project.frameNumber}
          </span>
          <span className="font-script text-xl text-[#C2B6A8]">
            {project.handwrittenNote}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F4EDE4] sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-[#C2B6A8]">
          {project.description}
        </p>

        {/* Unboxed Tech Metadata with typographic separators */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#EA8C3A]">
          {project.technologies.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2.5">
              <span>{tech}</span>
              {idx < project.technologies.length - 1 && (
                <span aria-hidden="true" className="text-[#8C7F72]">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-[#D95D24]/70 bg-[#D95D24]/15 px-4 py-2 text-xs font-semibold text-[#F4EDE4] transition-colors duration-150 hover:bg-[#E66A2C] hover:text-[#0A0908] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onRepoAction(project)}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-[#2C211A] bg-[#14110F] px-4 py-2 text-xs font-semibold text-[#F4EDE4] transition-colors duration-150 hover:border-[#EA8C3A] hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Link</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-2 text-xs font-medium text-[#C2B6A8] underline decoration-[#2C211A] underline-offset-4 transition-colors hover:text-[#F4EDE4] hover:decoration-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
          >
            <span>View Details</span>
          </button>
        </div>

        {isNoticeOpen && !project.githubUrl && (
          <p className="mt-3 border border-[#2C211A] bg-[#14110F] px-3.5 py-2.5 text-xs leading-relaxed text-[#C2B6A8]">
            Repository link is ready to be configured. Set{' '}
            <code className="font-mono text-[#EA8C3A]">githubUrl</code> for{' '}
            {project.title} in{' '}
            <code className="font-mono text-[#EA8C3A]">
              src/data/portfolioData.ts
            </code>
            .
          </p>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [pendingRepoNoticeId, setPendingRepoNoticeId] = useState<string | null>(
    null
  );

  const [taskflow, lifeOs, budgetBox, iplBooking] = PORTFOLIO_DATA.projects;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const handleRepoAction = (project: ProjectItem) => {
    setPendingRepoNoticeId((prev) => (prev === project.id ? null : project.id));
  };

  return (
    <section
      id="projects"
      className="border-b border-[#2C211A] bg-[#0A0908] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#2C211A] pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-2xl text-[#EA8C3A]">
              selected film &amp; software reels
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A89A8C]">
            Practical builds exploring productivity systems, personal finance
            persistence, and responsive web interfaces.
          </p>
        </div>

        {/* Spread 1: TaskFlow (Wide Featured Editorial Spread) */}
        <motion.article
          id={`project-${taskflow.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-8 border-b border-[#2C211A] py-14 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <ProjectVisual project={taskflow} onInspect={setActiveProject} />
          </div>
          <div className="lg:col-span-5">
            <ProjectMetaAndActions
              project={taskflow}
              onInspect={setActiveProject}
              pendingRepoNoticeId={pendingRepoNoticeId}
              onRepoAction={handleRepoAction}
            />
          </div>
        </motion.article>

        {/* Spread 2 & 3: Staggered Editorial Diptych (LIFE OS + Budget.Box) */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#2C211A] py-14 lg:grid-cols-2 lg:gap-14">
          <motion.article
            id={`project-${lifeOs.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <ProjectVisual project={lifeOs} onInspect={setActiveProject} />
            <ProjectMetaAndActions
              project={lifeOs}
              onInspect={setActiveProject}
              pendingRepoNoticeId={pendingRepoNoticeId}
              onRepoAction={handleRepoAction}
            />
          </motion.article>

          <motion.article
            id={`project-${budgetBox.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col gap-6 lg:mt-14"
          >
            <ProjectVisual project={budgetBox} onInspect={setActiveProject} />
            <ProjectMetaAndActions
              project={budgetBox}
              onInspect={setActiveProject}
              pendingRepoNoticeId={pendingRepoNoticeId}
              onRepoAction={handleRepoAction}
            />
          </motion.article>
        </div>

        {/* Spread 4: IPL Booking (Wide Reverse Editorial Spread) */}
        <motion.article
          id={`project-${iplBooking.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-8 pt-14 lg:grid-cols-12 lg:gap-12"
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <ProjectMetaAndActions
              project={iplBooking}
              onInspect={setActiveProject}
              pendingRepoNoticeId={pendingRepoNoticeId}
              onRepoAction={handleRepoAction}
            />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <ProjectVisual project={iplBooking} onInspect={setActiveProject} />
          </div>
        </motion.article>
      </div>

      {/* Editorial Lightbox / Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0908]/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#2C211A] bg-[#13110F] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#2C211A] pb-4">
              <div>
                <span className="font-mono text-xs tabular-nums text-[#EA8C3A]">
                  FRAME {activeProject.frameNumber}
                </span>
                <h3
                  id="lightbox-project-title"
                  className="mt-1 text-2xl font-bold text-[#F4EDE4] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project detail modal"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#2C211A] text-[#F4EDE4] transition-colors hover:border-[#EA8C3A] hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-[#2C211A] bg-[#0A0908]">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="font-script text-xl text-[#EA8C3A]">
                  {activeProject.handwrittenNote}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#D8CEC2]">
                  {activeProject.extendedSummary}
                </p>
              </div>

              <div className="border-t border-[#2C211A] pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="text-xs font-medium tracking-wide text-[#A89A8C]">
                  Built With
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EA8C3A]">
                  {activeProject.technologies.join(' · ')}
                </p>

                <div className="mt-5">
                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#E66A2C] px-4 py-2 text-xs font-semibold text-[#0A0908] transition-colors hover:bg-[#EA8C3A]"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>Open on GitHub</span>
                    </a>
                  ) : (
                    <p className="border border-[#2C211A] bg-[#0A0908] p-3 text-xs leading-relaxed text-[#A89A8C]">
                      GitHub link placeholder. Add your repository URL in{' '}
                      <code className="font-mono text-[#EA8C3A]">
                        portfolioData.ts
                      </code>
                      .
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
