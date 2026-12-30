import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { calculateCappedParallax } from '../utils/scrollAnimation';

const DEFAULT_PORTRAIT_URL =
  '/assets/aistudio/PHOTO-2026-12-28-10-45-09_Background_Removed_0eac7216.png';

export function HeroSection() {
  const [parallax, setParallax] = useState({ glowY: 0, portraitY: 0 });

  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mediaQuery?.matches) {
      setParallax({ glowY: 0, portraitY: 0 });
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setParallax({
        glowY: calculateCappedParallax(y, 0.055, 26),
        portraitY: calculateCappedParallax(y, 0.035, 18),
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setParallax({ glowY: 0, portraitY: 0 });
      } else {
        scheduleUpdate();
      }
    };

    mediaQuery?.addEventListener('change', handlePreferenceChange);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      mediaQuery?.removeEventListener('change', handlePreferenceChange);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-white/[0.06]"
    >
      {/* Dedicated ambient radial cyan glow layer with subtle capped parallax */}
      <div
        aria-hidden="true"
        className="hero-ambient pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallax.glowY}px, 0)` }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Hero typography & CTAs */}
          <div className="relative z-20 lg:col-span-6 flex flex-col items-start">
            <div
              className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-cyan-400/25 text-xs font-medium text-cyan-200 mb-5"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{resumeData.heroPillBadge}</span>
            </div>

            <h1
              className="hero-stagger font-display font-extrabold tracking-tight leading-[1.05] text-[clamp(2.5rem,4.7vw,4.1rem)] text-white mb-5"
              style={{ animationDelay: '65ms' }}
            >
              <span className="block">
                {resumeData.heroHeadlineLine1.white}{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-teal-300 bg-clip-text text-transparent">
                  {resumeData.heroHeadlineLine1.accent}
                </span>
              </span>
              <span className="block">
                {resumeData.heroHeadlineLine2.white}{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-teal-300 bg-clip-text text-transparent">
                  {resumeData.heroHeadlineLine2.accent}
                </span>
              </span>
            </h1>

            <p
              className="hero-stagger font-display text-lg sm:text-xl font-bold text-white mb-3"
              style={{ animationDelay: '120ms' }}
            >
              {resumeData.heroGreeting}
            </p>

            <p
              className="hero-stagger text-[14.5px] sm:text-[15px] leading-relaxed text-slate-200 max-w-[54ch] mb-3"
              style={{ animationDelay: '170ms' }}
            >
              {resumeData.heroParagraph1}
            </p>

            <p
              className="hero-stagger text-[14px] sm:text-[14.5px] leading-relaxed text-slate-300 max-w-[54ch] mb-3"
              style={{ animationDelay: '215ms' }}
            >
              {resumeData.heroParagraph2}
            </p>

            <p
              className="hero-stagger text-[14px] sm:text-[14.5px] leading-relaxed text-slate-400 max-w-[54ch] mb-4"
              style={{ animationDelay: '255ms' }}
            >
              {resumeData.heroParagraph3}
            </p>

            <p
              className="hero-stagger font-display text-base sm:text-lg font-semibold bg-gradient-to-r from-cyan-300 via-sky-300 to-teal-200 bg-clip-text text-transparent mb-6"
              style={{ animationDelay: '295ms' }}
            >
              {resumeData.heroTagline}
            </p>

            <div
              className="hero-stagger flex flex-wrap items-center gap-3.5 mb-5"
              style={{ animationDelay: '335ms' }}
            >
              <a
                href="#portfolio"
                className="cyan-cta inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070a]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/[0.03] border border-cyan-400/35 hover:border-cyan-400/70 hover:bg-cyan-500/10 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Let&apos;s Talk
              </a>
            </div>

            <div
              className="hero-stagger inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/12 text-xs sm:text-[13px] font-medium text-slate-200"
              style={{ animationDelay: '375ms' }}
            >
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)] shrink-0"
                aria-hidden="true"
              />
              <span>{resumeData.availabilityText}</span>
            </div>
          </div>

          {/* Right column: Frameless portrait */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div
              className="hero-stagger relative z-10 aspect-[4/4.2] lg:aspect-auto lg:h-[600px] xl:h-[650px] w-full max-w-[540px] lg:max-w-[600px] flex items-end justify-center lg:-mb-24 pointer-events-none select-none will-change-transform"
              style={{ animationDelay: '110ms' }}
            >
              <div
                className="w-full h-full flex items-end justify-center will-change-transform"
                style={{ transform: `translate3d(0, ${parallax.portraitY}px, 0)` }}
              >
                <img
                  src={DEFAULT_PORTRAIT_URL}
                  alt={`Portrait of ${resumeData.fullName}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom scale-[1.16] origin-bottom drop-shadow-[0_22px_48px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Soft bottom fade into the obsidian hero canvas */}
              <div
                className="pointer-events-none absolute -inset-x-10 bottom-0 h-24 bg-gradient-to-t from-[#05070a] via-[#05070a]/35 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

