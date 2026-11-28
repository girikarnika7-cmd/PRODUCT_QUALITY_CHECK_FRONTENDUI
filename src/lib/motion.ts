import type { Transition } from 'motion/react';

/**
 * Shared Motion (Framer Motion) spring physics transitions for point-to-point UI animations.
 */
export const SPRING_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 22,
  mass: 0.9,
};

export const POINT_TO_POINT_SPRING: Transition = {
  type: 'spring',
  stiffness: 195,
  damping: 19,
  mass: 0.95,
};

export const FAST_SPRING: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 26,
  mass: 0.75,
};

export const MECHANICAL_SPRING: Transition = {
  type: 'spring',
  stiffness: 160,
  damping: 21,
  mass: 1.1,
};
