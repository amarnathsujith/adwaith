import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8 bg-[#05070a]">
      <ScrollReveal
        variant="fade"
        durationMs={420}
        className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400"
      >
        <p>© 2026 {resumeData.fullName} — Built as a client-side portfolio.</p>
        <div className="flex items-center gap-5">
          <a
            href="#top"
            className="hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Back to top
          </a>
          <a
            href={resumeData.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
        </div>
      </ScrollReveal>
    </footer>
  );
}

