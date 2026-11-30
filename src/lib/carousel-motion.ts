export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
  restDelta: number;
  restSpeed: number;
}

export const DEFAULT_SPRING: SpringConfig = {
  stiffness: 290,
  damping: 28,
  mass: 1,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export interface SpringState {
  value: number;
  velocity: number;
  done: boolean;
}

/**
 * Advances a 1D damped harmonic oscillator one timestep toward `target`.
 * Uses semi-implicit Euler integration with clamped dt for frame-rate independence.
 */
export function stepSpring(
  current: number,
  target: number,
  velocity: number,
  dtSeconds: number,
  config: SpringConfig = DEFAULT_SPRING
): SpringState {
  const dt = Math.min(Math.max(dtSeconds, 0), 0.05);
  if (dt === 0) {
    return {
      value: current,
      velocity,
      done:
        Math.abs(target - current) <= config.restDelta && Math.abs(velocity) <= config.restSpeed,
    };
  }

  const displacement = current - target;
  const springForce = -config.stiffness * displacement;
  const dampingForce = -config.damping * velocity;
  const acceleration = (springForce + dampingForce) / config.mass;

  const nextVelocity = velocity + acceleration * dt;
  const nextValue = current + nextVelocity * dt;

  const isAtRest =
    Math.abs(target - nextValue) <= config.restDelta && Math.abs(nextVelocity) <= config.restSpeed;

  if (isAtRest) {
    return { value: target, velocity: 0, done: true };
  }

  return { value: nextValue, velocity: nextVelocity, done: false };
}

/**
 * Wraps an integer index into `[0, length - 1]`.
 */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Computes the shortest signed circular distance from `position` to `slideIndex`
 * on a ring of size `length`. Returns values in `[-length/2, length/2]`.
 */
export function circularDistance(slideIndex: number, position: number, length: number): number {
  if (length <= 1) return 0;
  let diff = slideIndex - position;
  const half = length / 2;
  while (diff > half) diff -= length;
  while (diff < -half) diff += length;
  return diff;
}

/**
 * Computes the shortest target coordinate from `currentPosition` to reach `targetIndex`
 * cleanly around the ring (preventing awkward multi-slide rewind jumps).
 */
export function nearestRingTarget(
  currentPosition: number,
  targetIndex: number,
  length: number
): number {
  if (length <= 1) return 0;
  const currentWrapped = wrapIndex(Math.round(currentPosition), length);
  let delta = wrapIndex(targetIndex, length) - currentWrapped;
  const half = length / 2;
  if (delta > half) delta -= length;
  if (delta < -half) delta += length;
  return Math.round(currentPosition) + delta;
}

/**
 * Decides the next slide offset (-1, 0, +1) from a completed drag gesture
 * based on displacement ratio and release velocity (slides per second).
 */
export function resolveDragStep(
  dragDeltaSlides: number,
  velocitySlidesPerSec: number,
  distanceThreshold = 0.2,
  velocityThreshold = 0.65
): -1 | 0 | 1 {
  if (velocitySlidesPerSec <= -velocityThreshold) return 1;
  if (velocitySlidesPerSec >= velocityThreshold) return -1;
  if (dragDeltaSlides <= -distanceThreshold) return 1;
  if (dragDeltaSlides >= distanceThreshold) return -1;
  return 0;
}

/**
 * Formats a 1-based slide counter (e.g. "01 / 05").
 */
export function formatSlideCounter(index: number, total: number): string {
  const pad = total >= 10 ? 2 : 2;
  const current = String(wrapIndex(index, Math.max(total, 1)) + 1).padStart(pad, '0');
  const count = String(total).padStart(pad, '0');
  return `${current} / ${count}`;
}

export interface SpringCarouselOptions {
  total: number;
  spring?: Partial<SpringConfig>;
  reducedMotion?: boolean;
  onRender: (position: number, activeIndex: number, isDragging: boolean) => void;
  onActiveChange?: (activeIndex: number) => void;
}

export interface SpringCarouselController {
  goTo: (index: number) => void;
  step: (delta: number) => void;
  getActiveIndex: () => number;
  attachDrag: (element: HTMLElement) => () => void;
  destroy: () => void;
}

/**
 * Creates a physics-driven carousel controller with spring interpolation,
 * pointer drag/swipe momentum, and reduced-motion support.
 */
export function createSpringCarousel(options: SpringCarouselOptions): SpringCarouselController {
  const { total, onRender, onActiveChange } = options;
  const springConfig: SpringConfig = { ...DEFAULT_SPRING, ...options.spring };
  const prefersReducedMotion =
    options.reducedMotion ??
    (typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  let position = 0;
  let target = 0;
  let velocity = 0;
  let activeIndex = 0;
  let isDragging = false;
  let rafId: number | null = null;
  let lastTime = 0;
  let destroyed = false;

  function emitActive(nextIndex: number) {
    const wrapped = wrapIndex(nextIndex, total);
    if (wrapped !== activeIndex) {
      activeIndex = wrapped;
      onActiveChange?.(activeIndex);
    }
  }

  function render() {
    onRender(position, activeIndex, isDragging);
  }

  function stopLoop() {
    if (rafId !== null && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now: number) {
    if (destroyed) return;
    const dt = lastTime === 0 ? 1 / 60 : (now - lastTime) / 1000;
    lastTime = now;

    const next = stepSpring(position, target, velocity, dt, springConfig);
    position = next.value;
    velocity = next.velocity;
    render();

    if (next.done) {
      rafId = null;
      lastTime = 0;
    } else {
      rafId = requestAnimationFrame(tick);
    }
  }

  function startLoop() {
    if (destroyed || isDragging) return;
    if (prefersReducedMotion || typeof requestAnimationFrame === 'undefined') {
      position = target;
      velocity = 0;
      render();
      return;
    }
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function goTo(index: number) {
    if (total <= 1) return;
    target = nearestRingTarget(position, index, total);
    emitActive(index);
    startLoop();
  }

  function step(delta: number) {
    if (total <= 1) return;
    target = Math.round(target) + delta;
    emitActive(target);
    startLoop();
  }

  function attachDrag(element: HTMLElement): () => void {
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let startPos = 0;
    let lastX = 0;
    let lastMoveTime = 0;
    let dragVelocitySlides = 0;
    let axisLocked: 'x' | 'y' | null = null;
    let moved = false;

    const onPointerDown = (e: PointerEvent) => {
      if (total <= 1) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      // Do not hijack clicks on interactive controls inside the stage
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('button, a, input, textarea, select')) return;

      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastMoveTime = performance.now();
      startPos = position;
      dragVelocitySlides = 0;
      axisLocked = null;
      moved = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (axisLocked === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (axisLocked === 'x') {
          isDragging = true;
          stopLoop();
          element.setPointerCapture?.(pointerId);
          element.dataset.dragging = 'true';
        }
      }

      if (axisLocked !== 'x') return;

      moved = true;
      const width = Math.max(element.clientWidth, 260);
      const now = performance.now();
      const dt = Math.max((now - lastMoveTime) / 1000, 0.004);
      const instantVel = (e.clientX - lastX) / width / dt;
      // Exponential smoothing for stable release velocity
      dragVelocitySlides = dragVelocitySlides * 0.65 + instantVel * 0.35;
      lastX = e.clientX;
      lastMoveTime = now;

      position = startPos - dx / width;
      render();
    };

    const finishDrag = (e: PointerEvent) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const wasDragging = isDragging;
      const dx = e.clientX - startX;
      const width = Math.max(element.clientWidth, 260);

      if (element.hasPointerCapture?.(pointerId)) {
        element.releasePointerCapture(pointerId);
      }

      pointerId = null;
      isDragging = false;
      delete element.dataset.dragging;

      if (!wasDragging) return;

      const deltaSlides = dx / width;
      const stepDelta = resolveDragStep(deltaSlides, dragVelocitySlides);
      target = Math.round(startPos) + stepDelta;
      velocity = -dragVelocitySlides * 0.45;
      emitActive(target);
      startLoop();

      if (moved) {
        // Suppress accidental click right after a drag gesture
        const suppressClick = (clickEvent: MouseEvent) => {
          clickEvent.preventDefault();
          clickEvent.stopPropagation();
        };
        element.addEventListener('click', suppressClick, { capture: true, once: true });
        setTimeout(() => {
          element.removeEventListener('click', suppressClick, { capture: true });
        }, 60);
      }
    };

    element.addEventListener('pointerdown', onPointerDown);
    element.addEventListener('pointermove', onPointerMove);
    element.addEventListener('pointerup', finishDrag);
    element.addEventListener('pointercancel', finishDrag);

    return () => {
      element.removeEventListener('pointerdown', onPointerDown);
      element.removeEventListener('pointermove', onPointerMove);
      element.removeEventListener('pointerup', finishDrag);
      element.removeEventListener('pointercancel', finishDrag);
    };
  }

  // Initial render
  render();

  return {
    goTo,
    step,
    getActiveIndex: () => activeIndex,
    attachDrag,
    destroy: () => {
      destroyed = true;
      stopLoop();
    },
  };
}
