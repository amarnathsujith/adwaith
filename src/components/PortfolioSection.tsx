import { useEffect, useState } from 'react';
import { ArrowUpRight, BarChart3, Megaphone, X } from 'lucide-react';
import { ProjectItem, resumeData } from '../data/resumeData';
import { getStaggerDelay } from '../utils/scrollAnimation';
import { ScrollReveal } from './ScrollReveal';

type ProjectFilter = 'All' | 'Analytics' | 'Campaigns';

const FILTERS: ProjectFilter[] = ['All', 'Analytics', 'Campaigns'];

export function PortfolioSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    filter === 'All'
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400 mb-2">Portfolio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Projects
            </h2>
            <p className="text-[15px] text-slate-400 mt-3 leading-relaxed">
              Click any project card to review the scope, tools used, and outcomes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 self-start"
          >
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                aria-pressed={filter === tab}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  filter === tab
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {visibleProjects.map((project, idx) => {
            const Icon = project.category === 'Analytics' ? BarChart3 : Megaphone;
            return (
              <ScrollReveal
                key={project.id}
                delayMs={getStaggerDelay(idx, 80, 160)}
                durationMs={460}
                className="flex"
              >
                <article className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_14px_36px_-18px_rgba(34,211,238,0.28)]">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-cyan-300" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {project.period ?? project.category}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-cyan-300 mb-2">
                    {project.subtitle}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white leading-snug mb-3">
                    {project.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-300 mb-5">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 mb-6">
                    <span className="text-slate-500">Tools:</span>
                    {project.tools.map((tool, idx) => (
                      <span key={tool} className="inline-flex items-center gap-2.5">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span className="text-slate-200 font-medium">{tool}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-400 leading-relaxed max-w-[40ch]">
                    {project.outcome}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-cyan-200 bg-cyan-500/12 border border-cyan-400/30 hover:bg-cyan-500/22 hover:border-cyan-400/60 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#0a111c] border border-cyan-400/30 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4 bg-[#0d1624]">
              <div>
                <p className="text-xs font-medium text-cyan-300 mb-1">
                  {selectedProject.subtitle}
                  {selectedProject.period ? ` · ${selectedProject.period}` : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white leading-snug"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2">Overview</h4>
                <p className="text-[15px] leading-relaxed text-slate-200">
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-3">
                  Key Contributions
                </h4>
                <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-slate-300">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full text-xs font-medium text-cyan-200 bg-cyan-500/10 border border-cyan-400/25"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors self-start sm:self-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
