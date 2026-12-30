import { BarChart2, Handshake, Layers, Wrench } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { getStaggerDelay } from '../utils/scrollAnimation';
import { ScrollReveal } from './ScrollReveal';

const GROUP_ICONS: Record<string, typeof Layers> = {
  'digital-marketing': Layers,
  'sales-client-handling': Handshake,
  'research-analytics': BarChart2,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-cyan-400 mb-2">Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Capabilities &amp; Tools
          </h2>
          <p className="text-[15px] text-slate-400 mt-3 leading-relaxed">
            A balanced toolkit spanning demand generation, client communication, market research, and campaign analytics.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeData.skillGroups.map((group, groupIdx) => {
            const Icon = GROUP_ICONS[group.id] ?? Layers;
            return (
              <ScrollReveal
                key={group.id}
                delayMs={getStaggerDelay(groupIdx, 60, 180)}
                durationMs={450}
                className="flex"
              >
                <div className="surface-card rounded-2xl p-6 sm:p-7 transition-colors flex flex-col justify-between w-full">
                  <div className="mb-5">
                    <div className="inline-flex items-center gap-2.5 mb-2">
                      <span className="w-9 h-9 rounded-lg bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-cyan-300" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-white">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill, chipIdx) => (
                      <ScrollReveal
                        key={skill}
                        as="span"
                        variant="pop"
                        durationMs={360}
                        delayMs={getStaggerDelay(chipIdx, 28, 168)}
                        className="inline-flex"
                      >
                        <span className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-cyan-100 bg-cyan-500/[0.08] border border-cyan-400/30 hover:border-cyan-300/65 hover:bg-cyan-500/15 transition-colors">
                          {skill}
                        </span>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

