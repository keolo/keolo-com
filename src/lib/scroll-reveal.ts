/**
 * Scroll Reveal animation controller
 *
 * Observes elements with `.reveal-on-scroll` and adds `.is-visible`
 * once they enter the viewport. Respects `prefers-reduced-motion`
 * and gracefully falls back when `IntersectionObserver` is unavailable.
 */

export interface ScrollRevealOptions {
  selector?: string;
  rootMargin?: string;
  threshold?: number;
  reducedMotion?: boolean;
}

export interface ScrollRevealController {
  destroy: () => void;
}

export function initScrollReveal(options: ScrollRevealOptions = {}): ScrollRevealController | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  const {
    selector = '.reveal-on-scroll',
    rootMargin = '0px 0px -24px 0px',
    threshold = 0.08,
  } = options;

  const elements = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.classList.contains('is-visible')
  );

  if (elements.length === 0) {
    return null;
  }

  const prefersReducedMotion =
    options.reducedMotion ??
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ??
    false;

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    for (const el of elements) {
      el.classList.add('is-visible');
    }
    return { destroy: () => {} };
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin, threshold }
  );

  for (const el of elements) {
    observer.observe(el);
  }

  return {
    destroy: () => {
      observer.disconnect();
    },
  };
}
