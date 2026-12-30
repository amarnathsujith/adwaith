import { Award, GraduationCap, UserRound } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { getStaggerDelay } from '../utils/scrollAnimation';
import { ScrollReveal } from './ScrollReveal';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-cyan-400 mb-2">About</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Profile, Education &amp; Certifications
          </h2>
        </ScrollReveal>

        {/* Summary + Education grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <ScrollReveal delayMs={60} className="lg:col-span-6 flex">
            <div className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors w-full">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-white mb-4">
                  <UserRound className="w-4 h-4 text-cyan-400" />
                  <span>Professional Summary</span>
                </div>
                <p className="text-[15.5px] leading-relaxed text-slate-300">
                  {resumeData.summary}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
                <span className="text-slate-200 font-medium">{resumeData.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{resumeData.headlineRole}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6 flex flex-col gap-5">
            {resumeData.education.map((edu, idx) => (
              <ScrollReveal
                key={edu.id}
                delayMs={100 + idx * 60}
                className="flex-1 flex"
              >
                <article className="surface-card rounded-2xl p-6 transition-colors flex-1 flex flex-col justify-between w-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 mb-2">
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        <span>Education</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-300 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  {edu.details && (
                    <p className="mt-4 pt-3 border-t border-white/[0.08] font-mono text-xs text-cyan-200 tabular-nums">
                      {edu.details}
                    </p>
                  )}
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <ScrollReveal variant="fade" className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-cyan-400" />
            <h3 className="font-display text-lg font-bold text-white">Certifications</h3>
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              ({resumeData.certifications.length})
            </span>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumeData.certifications.map((cert, idx) => (
              <ScrollReveal
                key={cert.id}
                delayMs={getStaggerDelay(idx, 45, 180)}
                durationMs={420}
                className="flex"
              >
                <div className="surface-card rounded-xl p-5 transition-colors flex flex-col justify-between gap-3 w-full">
                  <div>
                    <h4 className="font-display text-[15px] font-bold text-white leading-snug">
                      {cert.name}
                    </h4>
                    {cert.detail && (
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400 pt-2 border-t border-white/[0.07]">
                    <span className="text-cyan-300 font-medium">{cert.issuer}</span>
                    <span className="font-mono tabular-nums">{cert.year}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
