/**
 * Footer Reveal animation logic
 *
 * Implements the scroll-linked sticky under-page footer reveal effect
 * modeled after Motion's react-footer-reveal component:
 * - Footer stays sticky under the main content flow at z-index -1.
 * - As the user scrolls to uncover the footer, it fades from 0 to 1 opacity,
 *   scales from 0.9 to 1.0, and unblurs from 6px to 0px with transformOrigin: "50% 100%".
 * - Fully supports prefers-reduced-motion accessibility.
 */

export interface FooterRevealProgress {
  scrollYProgress: number;
  ratio: number;
  progress: number;
  opacity: number;
  scale: number;
  blur: number;
  filter: string;
  isActive: boolean;
}

/**
 * Computes progress, opacity, scale, and filter for the footer reveal.
 *
 * @param contentBottom - Y position of the bottom of the main content relative to the document
 * @param footerHeight - Measured height of the footer element
 * @param scrollY - Current window.scrollY
 * @param viewportHeight - Current window.innerHeight
 * @param prefersReducedMotion - Whether the user has requested reduced motion
 */
export function calculateFooterRevealProgress(
  contentBottom: number,
  footerHeight: number,
  scrollY: number,
  viewportHeight: number,
  prefersReducedMotion = false
): FooterRevealProgress {
  const safeViewport = Math.max(viewportHeight, 1);
  const safeFooter = Math.max(footerHeight, 1);
  const ratio = Math.min(0.95, Math.max(0.05, safeFooter / safeViewport));

  // Offset ["end end", "end start"]
  // 0 when content bottom hits viewport bottom (scrollY + viewportHeight = contentBottom)
  // 1 when content bottom hits viewport top (scrollY = contentBottom)
  const scrollPast = scrollY + safeViewport - contentBottom;
  const scrollYProgress = scrollPast / safeViewport;

  if (prefersReducedMotion) {
    return {
      scrollYProgress,
      ratio,
      progress: scrollPast >= safeFooter ? 1 : Math.max(0, scrollPast / safeFooter),
      opacity: 1,
      scale: 1,
      blur: 0,
      filter: 'none',
      isActive: false,
    };
  }

  // Linear mapping across [0, ratio]
  const rawProgress = scrollYProgress / ratio;
  const progress = Math.min(1, Math.max(0, rawProgress));

  const opacity = progress;
  const scale = 0.9 + 0.1 * progress;
  const blur = Math.max(0, 6 * (1 - progress));
  const filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : 'none';
  const isActive = scrollYProgress > 0.0001 && scrollYProgress < ratio;

  return {
    scrollYProgress,
    ratio,
    progress,
    opacity,
    scale,
    blur,
    filter,
    isActive,
  };
}

export interface FooterRevealOptions {
  root?: HTMLElement | null;
  content?: HTMLElement | null;
  footer?: HTMLElement | null;
  opacityEl?: HTMLElement | null;
  innerEl?: HTMLElement | null;
  reducedMotion?: boolean;
}

export interface FooterRevealController {
  update: () => void;
  destroy: () => void;
}

/**
 * Initializes the DOM controller for the sticky reveal footer.
 */
export function initFooterReveal(options: FooterRevealOptions = {}): FooterRevealController | null {
  if (typeof window === 'undefined') return null;

  const root = options.root ?? document.querySelector<HTMLElement>('[data-footer-reveal-root]');
  const content =
    options.content ?? document.querySelector<HTMLElement>('[data-footer-reveal-content]');
  const footer =
    options.footer ?? document.querySelector<HTMLElement>('[data-footer-reveal-footer]');
  const opacityEl =
    options.opacityEl ?? footer?.querySelector<HTMLElement>('[data-footer-reveal-opacity]') ?? null;
  const innerEl =
    options.innerEl ?? footer?.querySelector<HTMLElement>('[data-footer-reveal-inner]') ?? null;

  if (!root || !content || !footer || !opacityEl || !innerEl) {
    return null;
  }

  const elContent = content;
  const elFooter = footer;
  const elOpacity = opacityEl;
  const elInner = innerEl;

  const motionMediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let isReducedMotion = options.reducedMotion ?? motionMediaQuery?.matches ?? false;

  let rafId: number | null = null;
  let isDestroyed = false;

  function applyStyles(progress: FooterRevealProgress) {
    if (isDestroyed) return;

    elOpacity.style.opacity = progress.opacity.toFixed(4);
    elOpacity.style.willChange = progress.isActive ? 'opacity' : 'auto';

    elInner.style.transform = `scale(${progress.scale.toFixed(4)})`;
    elInner.style.filter = progress.filter;
    elInner.style.transformOrigin = '50% 100%';
    elInner.style.willChange = progress.isActive ? 'transform, filter' : 'auto';
  }

  function render() {
    if (isDestroyed) return;
    const viewportHeight = window.innerHeight || 1;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const contentRect = elContent.getBoundingClientRect();
    const contentBottom = contentRect.bottom + scrollY;
    const footerHeight = elFooter.offsetHeight;

    const progress = calculateFooterRevealProgress(
      contentBottom,
      footerHeight,
      scrollY,
      viewportHeight,
      isReducedMotion
    );

    applyStyles(progress);
  }

  function requestTick() {
    if (rafId !== null || isDestroyed) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  }

  // Initial measurement and render
  render();

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);

  let resizeObserver: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => requestTick());
    resizeObserver.observe(elContent);
    resizeObserver.observe(elFooter);
  }

  const onMotionChange = (e: MediaQueryListEvent) => {
    isReducedMotion = e.matches;
    requestTick();
  };
  motionMediaQuery?.addEventListener?.('change', onMotionChange);

  return {
    update: render,
    destroy: () => {
      isDestroyed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', requestTick);
      resizeObserver?.disconnect();
      motionMediaQuery?.removeEventListener?.('change', onMotionChange);
    },
  };
}
