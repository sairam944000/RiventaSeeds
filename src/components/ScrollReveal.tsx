import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const HIDDEN_TRANSFORMS: Record<RevealVariant, string> = {
  'fade-up': 'translate-y-7 opacity-0',
  'fade-left': '-translate-x-7 opacity-0',
  'fade-right': 'translate-x-7 opacity-0',
  'scale-in': 'scale-[0.96] translate-y-4 opacity-0',
  fade: 'opacity-0',
};

/**
 * Lightweight GPU-accelerated IntersectionObserver scroll reveal.
 * - Starts visible during SSR / static prerender and when prefers-reduced-motion is enabled.
 * - Triggers once as elements enter the viewport for silky, Stripe/Linear-grade pacing.
 */
export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 650,
  className = '',
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    // Reveal immediately if already inside or above the viewport on mount
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -48px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-[opacity,transform] will-change-[opacity,transform] ${
        isVisible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : HIDDEN_TRANSFORMS[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
