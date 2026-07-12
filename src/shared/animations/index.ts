// src/shared/animations/index.ts
import { Variants } from "framer-motion";

export const easeOutPower4 = [0.16, 1, 0.3, 1] as const;
export const springBounce = [0.34, 1.56, 0.64, 1] as const;

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: (custom?: { delay?: number; duration?: number }) => ({
    opacity: 1,
    transition: {
      duration: custom?.duration ?? 0.2,
      delay: custom?.delay ?? 0,
      ease: easeOutPower4,
    },
  }),
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

export const slideUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: (custom?: { delay?: number; duration?: number }) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: custom?.duration ?? 0.4,
      delay: custom?.delay ?? 0,
      ease: easeOutPower4,
    },
  }),
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -30 },
  animate: (custom?: { delay?: number; duration?: number }) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: custom?.duration ?? 0.4,
      delay: custom?.delay ?? 0,
      ease: easeOutPower4,
    },
  }),
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

export const scaleUp: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: (custom?: { delay?: number; duration?: number }) => ({
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      bounce: 0.2,
      duration: custom?.duration ?? 0.3,
      delay: custom?.delay ?? 0,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};
