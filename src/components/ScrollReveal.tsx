import { ElementType, ReactNode, useEffect, useRef, useState } from 'react';

export type RevealVariant = 'fade-up' | 'fade' | 'pop';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  durationMs?: number;
  variant?: RevealVariant;
  as?: ElementType;
  onReveal?: () => void;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  durationMs = 460,
  variant = 'fade-up',
  as: Component = 'div',
  onReveal,
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => prefersReducedMotion());
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  useEffect(() => {
    if (revealed) {
      onRevealRef.current?.();
      return;
    }

    const node = ref.current;
    if (!node) return;

    const triggerReveal = () => {
      setRevealed(true);
      onRevealRef.current?.();
    };

    const isInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.96;
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      triggerReveal();
      return;
    }

    // Immediate reveal if already visible or scrolled past (e.g. anchor jump or short viewport).
    if (isInOrAboveViewport()) {
      triggerReveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            triggerReveal();
            observer.unobserve(node);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);

    // Safety check for fast anchor jumps (#about, #experience, etc.) where smooth scroll skips past.
    const handleSafetyCheck = () => {
      if (isInOrAboveViewport()) {
        triggerReveal();
        observer.unobserve(node);
        observer.disconnect();
      }
    };

    window.addEventListener('hashchange', handleSafetyCheck, { passive: true });
    window.addEventListener('scroll', handleSafetyCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleSafetyCheck);
      window.removeEventListener('scroll', handleSafetyCheck);
    };
  }, [revealed]);

  const variantClass =
    variant === 'pop'
      ? 'reveal-pop'
      : variant === 'fade'
      ? 'reveal-fade'
      : 'reveal-fade-up';

  return (
    <Component
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`reveal-base ${variantClass} ${revealed ? 'reveal-visible' : ''} ${className}`}
      style={
        revealed
          ? {
              transitionDuration: `${durationMs}ms`,
              transitionDelay: `${delayMs}ms`,
            }
          : {
              transitionDuration: `${durationMs}ms`,
              transitionDelay: '0ms',
            }
      }
    >
      {children}
    </Component>
  );
}
