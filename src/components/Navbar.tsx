import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { ScrollProgressBar } from './ScrollProgressBar';

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#05070a]/85 backdrop-blur-xl border-b border-white/10'
          : 'bg-[#05070a]/60 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="Marketing × Analytics — Adwaith Chandran P.U home"
          onClick={() => handleLinkClick('#top')}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md px-1 -ml-1"
        >
          <span>{resumeData.brandBadgeLeft}</span>
          <span className="text-slate-400 font-normal mx-1.5">×</span>
          <span className="text-cyan-400">{resumeData.brandBadgeRight}</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md px-1 py-0.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="cyan-cta px-5 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070a]"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/12 text-slate-200 hover:text-white hover:border-cyan-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/10 bg-[#070b11]/95 backdrop-blur-xl px-5 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="px-3 py-3 text-base font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => handleLinkClick('#contact')}
              className="cyan-cta mt-2 px-4 py-3 text-center text-sm font-semibold text-white rounded-lg"
            >
              Let&apos;s Talk
            </a>
          </nav>
        </div>
      )}
      <ScrollProgressBar />
    </header>
  );
}
