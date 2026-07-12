// src/shared/components/Card.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export default function Card({
  children,
  className = "",
  onClick,
  interactive = false,
}: CardProps) {
  const baseStyle =
    "relative rounded-xl border bg-slate-900/40 border-white/8 p-6 overflow-hidden backdrop-blur-md transition-all duration-300";

  const hoverStyle = interactive
    ? "hover:border-cyan-500/30 cursor-pointer shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
    : "";

  const motionProps = interactive
    ? {
        whileHover: { y: -6, scale: 1.01 },
        transition: { type: "spring" as const, stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <motion.div
      onClick={onClick}
      className={`${baseStyle} ${hoverStyle} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
