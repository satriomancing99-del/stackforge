// src/shared/components/AnimatedWrapper.tsx
"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { fadeIn, slideUp, slideInLeft, scaleUp } from "../animations";

type AnimationType = "fade" | "slide-up" | "slide-left" | "scale";

interface AnimatedWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  triggerOnce?: boolean;
}

const variantMap = {
  fade: fadeIn,
  "slide-up": slideUp,
  "slide-left": slideInLeft,
  scale: scaleUp,
};

export default function AnimatedWrapper({
  children,
  animation = "fade",
  delay = 0,
  duration,
  triggerOnce = true,
  className,
  ...props
}: AnimatedWrapperProps) {
  const selectedVariant = variantMap[animation];

  return (
    <motion.div
      variants={selectedVariant}
      initial="initial"
      whileInView="animate"
      viewport={{ once: triggerOnce, margin: "-10% 0px" }}
      custom={{ delay, duration }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
