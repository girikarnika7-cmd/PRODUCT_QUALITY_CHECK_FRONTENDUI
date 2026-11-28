export interface SpringState {
  value: number;
  velocity: number;
}

export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass?: number;
}

export const SPRING_PRESETS = {
  /** Snappy UI transitions and button/marker feedback */
  snappy: { stiffness: 320, damping: 26, mass: 0.85 },
  /** Natural point-to-point path movement */
  pointToPoint: { stiffness: 210, damping: 20, mass: 1.0 },
  /** Heavy precision hardware & 3D assembly layers */
  mechanical: { stiffness: 150, damping: 22, mass: 1.2 },
} as const;

/**
 * Second-order semi-implicit Euler spring integrator.
 * Advances a scalar value toward `target` over `dt` seconds without overshoot jitter.
 */
export function stepSpring(
  state: SpringState,
  target: number,
  dt: number,
  config: SpringConfig = SPRING_PRESETS.pointToPoint,
): SpringState {
  const clampedDt = Math.min(Math.max(dt, 0.001), 0.05);
  const mass = config.mass ?? 1;
  const force = -config.stiffness * (state.value - target);
  const dampingForce = -config.damping * state.velocity;
  const acceleration = (force + dampingForce) / mass;

  const nextVelocity = state.velocity + acceleration * clampedDt;
  const nextValue = state.value + nextVelocity * clampedDt;

  if (
    Math.abs(target - nextValue) < 0.0005 &&
    Math.abs(nextVelocity) < 0.001
  ) {
    return { value: target, velocity: 0 };
  }

  return { value: nextValue, velocity: nextVelocity };
}

/**
 * Analytical underdamped spring easing curve sampled at normalized progress t in [0, 1].
 * Produces a natural fluid spring curve for point-to-point paths and GSAP/Canvas keyframes.
 */
export function springEase(
  t: number,
  zeta = 0.72,
  omega = 10.5,
): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  if (clamped === 0) return 0;
  if (clamped === 1) return 1;

  const omegaD = omega * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  const decay = Math.exp(-zeta * omega * clamped);
  const cosTerm = Math.cos(omegaD * clamped);
  const sinTerm =
    ((zeta * omega) / omegaD) * Math.sin(omegaD * clamped);

  return 1 - decay * (cosTerm + sinTerm);
}

/**
 * Interpolates a 2D point from start to target using spring easing.
 */
export function interpolatePointSpring(
  from: { x: number; y: number },
  to: { x: number; y: number },
  progress: number,
): { x: number; y: number } {
  const eased = springEase(progress);
  return {
    x: from.x + (to.x - from.x) * eased,
    y: from.y + (to.y - from.y) * eased,
  };
}
