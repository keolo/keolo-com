/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it, vi } from 'vitest';
import { calculateFooterRevealProgress, initFooterReveal } from '../footer-reveal';

describe('footer-reveal animation math', () => {
  const viewportHeight = 1000;
  const footerHeight = 300;
  // contentBottom at 2000 means content ends at y = 2000.
  // Viewport bottom reaches content bottom at scrollY = 2000 - 1000 = 1000.
  const contentBottom = 2000;

  it('clamps to zero when content has not reached viewport bottom', () => {
    // scrollY = 500 => viewport bottom is at 1500 (500px before content ends)
    const result = calculateFooterRevealProgress(contentBottom, footerHeight, 500, viewportHeight);

    expect(result.progress).toBe(0);
    expect(result.opacity).toBe(0);
    expect(result.scale).toBe(0.9);
    expect(result.blur).toBe(6);
    expect(result.filter).toBe('blur(6.00px)');
    expect(result.isActive).toBe(false);
  });

  it('calculates midpoint values accurately', () => {
    // scrollY = 1150 => scrollPast = 1150 + 1000 - 2000 = 150px (half of 300px footer)
    const result = calculateFooterRevealProgress(contentBottom, footerHeight, 1150, viewportHeight);

    expect(result.ratio).toBeCloseTo(0.3, 3);
    expect(result.progress).toBeCloseTo(0.5, 3);
    expect(result.opacity).toBeCloseTo(0.5, 3);
    expect(result.scale).toBeCloseTo(0.95, 3);
    expect(result.blur).toBeCloseTo(3, 3);
    expect(result.filter).toBe('blur(3.00px)');
    expect(result.isActive).toBe(true);
  });

  it('clamps to 1 when footer is completely revealed', () => {
    // scrollY = 1300 => scrollPast = 1300 + 1000 - 2000 = 300px (100% of footer)
    const result = calculateFooterRevealProgress(contentBottom, footerHeight, 1300, viewportHeight);

    expect(result.progress).toBe(1);
    expect(result.opacity).toBe(1);
    expect(result.scale).toBe(1);
    expect(result.blur).toBe(0);
    expect(result.filter).toBe('none');
    expect(result.isActive).toBe(false);
  });

  it('clamps cleanly when over-scrolled past footer', () => {
    const result = calculateFooterRevealProgress(contentBottom, footerHeight, 1600, viewportHeight);

    expect(result.progress).toBe(1);
    expect(result.opacity).toBe(1);
    expect(result.scale).toBe(1);
    expect(result.filter).toBe('none');
  });

  it('handles prefers-reduced-motion by disabling transforms and blur', () => {
    const result = calculateFooterRevealProgress(
      contentBottom,
      footerHeight,
      500,
      viewportHeight,
      true
    );

    expect(result.opacity).toBe(1);
    expect(result.scale).toBe(1);
    expect(result.blur).toBe(0);
    expect(result.filter).toBe('none');
    expect(result.isActive).toBe(false);
  });

  it('clamps ratio within [0.05, 0.95]', () => {
    // Extremely tall footer relative to viewport
    const tall = calculateFooterRevealProgress(2000, 5000, 1000, 1000);
    expect(tall.ratio).toBe(0.95);

    // Extremely tiny footer relative to viewport
    const tiny = calculateFooterRevealProgress(2000, 10, 1000, 1000);
    expect(tiny.ratio).toBe(0.05);
  });
});

describe('initFooterReveal DOM controller', () => {
  it('returns null when elements are missing', () => {
    const controller = initFooterReveal({});
    expect(controller).toBeNull();
  });

  it('initializes and applies styles to elements', () => {
    const mockStyle: Record<string, string> = {};
    const opacityEl = {
      style: { ...mockStyle },
    } as any;
    const innerEl = {
      style: { ...mockStyle },
    } as any;
    const content = {
      getBoundingClientRect: () => ({ bottom: 1500 }),
    } as any;
    const footer = {
      offsetHeight: 300,
      querySelector: (selector: string) => {
        if (selector === '[data-footer-reveal-opacity]') return opacityEl;
        if (selector === '[data-footer-reveal-inner]') return innerEl;
        return null;
      },
    } as any;
    const root = {} as any;

    (globalThis as any).window = {
      innerHeight: 1000,
      scrollY: 1150,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      requestAnimationFrame: vi.fn(),
      cancelAnimationFrame: vi.fn(),
      matchMedia: vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    };

    const controller = initFooterReveal({
      root,
      content,
      footer,
      opacityEl,
      innerEl,
      reducedMotion: true,
    });

    expect(controller).not.toBeNull();
    expect(opacityEl.style.opacity).toBe('1.0000');
    expect(innerEl.style.transform).toBe('scale(1.0000)');
    expect(innerEl.style.filter).toBe('none');

    controller?.destroy();
  });
});
