import { describe, expect, it, vi } from 'vitest';
import {
  circularDistance,
  createSpringCarousel,
  formatSlideCounter,
  nearestRingTarget,
  resolveDragStep,
  stepSpring,
  wrapIndex,
} from '../carousel-motion';

describe('carousel-motion spring physics and ring math', () => {
  it('converges a spring smoothly to target without diverging', () => {
    let value = 0;
    let velocity = 0;
    let done = false;

    for (let i = 0; i < 240 && !done; i++) {
      const next = stepSpring(value, 1, velocity, 1 / 60);
      value = next.value;
      velocity = next.velocity;
      done = next.done;
    }

    expect(done).toBe(true);
    expect(value).toBe(1);
    expect(velocity).toBe(0);
  });

  it('wraps negative and overflow indices cleanly', () => {
    expect(wrapIndex(0, 5)).toBe(0);
    expect(wrapIndex(5, 5)).toBe(0);
    expect(wrapIndex(-1, 5)).toBe(4);
    expect(wrapIndex(-6, 5)).toBe(4);
  });

  it('computes shortest signed circular distance on a ring', () => {
    expect(circularDistance(0, 0, 5)).toBe(0);
    expect(circularDistance(1, 0, 5)).toBe(1);
    expect(circularDistance(4, 0, 5)).toBe(-1);
    expect(circularDistance(0, 4, 5)).toBe(1);
  });

  it('computes nearest ring target for direct dot jumps', () => {
    expect(nearestRingTarget(0, 4, 5)).toBe(-1);
    expect(nearestRingTarget(4, 0, 5)).toBe(5);
    expect(nearestRingTarget(1, 3, 5)).toBe(3);
  });

  it('resolves drag gestures by velocity or displacement threshold', () => {
    expect(resolveDragStep(-0.05, -1.2)).toBe(1);
    expect(resolveDragStep(0.05, 1.2)).toBe(-1);
    expect(resolveDragStep(-0.3, 0)).toBe(1);
    expect(resolveDragStep(0.3, 0)).toBe(-1);
    expect(resolveDragStep(0.08, 0.1)).toBe(0);
  });

  it('formats zero-padded slide counters', () => {
    expect(formatSlideCounter(0, 5)).toBe('01 / 05');
    expect(formatSlideCounter(4, 5)).toBe('05 / 05');
    expect(formatSlideCounter(6, 7)).toBe('07 / 07');
  });

  it('supports instant navigation in reduced-motion mode', () => {
    const onRender = vi.fn();
    const onActiveChange = vi.fn();

    const controller = createSpringCarousel({
      total: 5,
      reducedMotion: true,
      onRender,
      onActiveChange,
    });

    expect(controller.getActiveIndex()).toBe(0);

    controller.step(1);
    expect(controller.getActiveIndex()).toBe(1);
    expect(onActiveChange).toHaveBeenCalledWith(1);

    controller.goTo(4);
    expect(controller.getActiveIndex()).toBe(4);
    expect(onActiveChange).toHaveBeenCalledWith(4);

    controller.destroy();
  });
});
