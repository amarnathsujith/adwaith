import { useCallback, useState } from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { getStaggerDelay } from '../utils/scrollAnimation';
import { ScrollReveal } from './ScrollReveal';

export function ExperienceSection() {
  const [glowActiveIds, setGlowActiveIds] = useState<Record<string, boolean>>({});

  const handleCardReveal = useCallback((id: string) => {
    setGlowActiveIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-cyan-400 mb-2">Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Marketing &amp; Inside Sales Timeline
          </h2>
          <p className="text-[15px] text-slate-400 mt-3 leading-relaxed">
            Hands-on roles across demand generation, lead outreach, social campaigns, and analytics reporting.
          </p>
        </ScrollReveal>

        <div className="relative pl-6 sm:pl-9">
          {/* Vertical timeline line */}
          <div
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/70 via-cyan-400/25 to-transparent"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {resumeData.experience.map((item, index) => {
              const isGlowActive = Boolean(glowActiveIds[item.id]);
              return (
                <ScrollReveal
                  key={item.id}
                  as="article"
                  delayMs={getStaggerDelay(index, 90, 180)}
                  durationMs={480}
                  className="relative"
                  onReveal={() => handleCardReveal(item.id)}
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 sm:-left-9 top-6 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 transition-shadow duration-500 ${
                      item.isCurrent
                        ? 'bg-cyan-400 border-[#05070a] shadow-[0_0_16px_rgba(34,211,238,0.85)]'
                        : isGlowActive
                        ? 'bg-[#0b1220] border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.45)]'
                        : 'bg-[#0b1220] border-cyan-400/60'
                    }`}
                  />

                  <div
                    className={`surface-card timeline-glow-card rounded-2xl p-6 sm:p-8 ${
                      isGlowActive ? 'is-glow-active' : ''
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-cyan-300 font-semibold mb-1.5">
                          <Briefcase className="w-4 h-4 shrink-0" />
                          <span>{item.company}</span>
                          {item.locationOrMode && (
                            <>
                              <span className="text-slate-500" aria-hidden="true">·</span>
                              <span className="text-slate-300 font-normal">
                                {item.locationOrMode}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                          {item.role}
                        </h3>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start font-mono text-xs text-slate-200 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 text-[15px] leading-relaxed text-slate-300">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400">
                      {item.tags.map((tag, idx) => (
                        <span key={tag} className="inline-flex items-center gap-3">
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span className="text-slate-300">{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

