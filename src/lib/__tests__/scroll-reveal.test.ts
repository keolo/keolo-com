/* eslint-disable @typescript-eslint/no-explicit-any */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { initScrollReveal } from '../scroll-reveal';

function createMockElement(initialClasses: string[] = []) {
  const classes = new Set<string>(initialClasses);
  return {
    classList: {
      add: (cls: string) => classes.add(cls),
      remove: (cls: string) => classes.delete(cls),
      contains: (cls: string) => classes.has(cls),
    },
  } as unknown as HTMLElement;
}

describe('initScrollReveal', () => {
  const originalWindow = (globalThis as any).window;
  const originalDocument = (globalThis as any).document;
  const originalIO = (globalThis as any).IntersectionObserver;

  afterEach(() => {
    (globalThis as any).window = originalWindow;
    (globalThis as any).document = originalDocument;
    (globalThis as any).IntersectionObserver = originalIO;
  });

  it('returns null when no unrevealed elements exist', () => {
    (globalThis as any).window = {};
    (globalThis as any).document = {
      querySelectorAll: () => [],
    };

    expect(initScrollReveal()).toBeNull();
  });

  it('reveals intersecting elements and unobserves them', () => {
    const cardA = createMockElement(['reveal-on-scroll']);
    const cardB = createMockElement(['reveal-on-scroll']);

    let observerCallback: ((entries: any[]) => void) | undefined;
    const observe = vi.fn();
    const unobserve = vi.fn();
    const disconnect = vi.fn();

    (globalThis as any).window = {
      matchMedia: vi.fn().mockReturnValue({ matches: false }),
    };
    (globalThis as any).document = {
      querySelectorAll: () => [cardA, cardB],
    };
    (globalThis as any).IntersectionObserver = vi.fn(function (cb: (entries: any[]) => void) {
      observerCallback = cb;
      return { observe, unobserve, disconnect };
    });

    const controller = initScrollReveal();
    expect(controller).not.toBeNull();
    expect(observe).toHaveBeenCalledTimes(2);
    expect(cardA.classList.contains('is-visible')).toBe(false);
    expect(cardB.classList.contains('is-visible')).toBe(false);

    expect(observerCallback).toBeTypeOf('function');
    observerCallback!([
      { target: cardA, isIntersecting: true },
      { target: cardB, isIntersecting: false },
    ]);

    expect(cardA.classList.contains('is-visible')).toBe(true);
    expect(cardB.classList.contains('is-visible')).toBe(false);
    expect(unobserve).toHaveBeenCalledTimes(1);
    expect(unobserve).toHaveBeenCalledWith(cardA);

    controller?.destroy();
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('immediately reveals all elements when prefers-reduced-motion is enabled', () => {
    const card = createMockElement(['reveal-on-scroll']);

    (globalThis as any).window = {
      matchMedia: vi.fn().mockReturnValue({ matches: true }),
    };
    (globalThis as any).document = {
      querySelectorAll: () => [card],
    };

    const controller = initScrollReveal();
    expect(controller).not.toBeNull();
    expect(card.classList.contains('is-visible')).toBe(true);
  });

  it('immediately reveals all elements when IntersectionObserver is unavailable', () => {
    const card = createMockElement(['reveal-on-scroll']);

    (globalThis as any).window = {
      matchMedia: vi.fn().mockReturnValue({ matches: false }),
    };
    (globalThis as any).document = {
      querySelectorAll: () => [card],
    };
    (globalThis as any).IntersectionObserver = undefined;

    const controller = initScrollReveal();
    expect(controller).not.toBeNull();
    expect(card.classList.contains('is-visible')).toBe(true);
  });
});
