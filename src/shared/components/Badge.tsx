// src/shared/components/Badge.tsx
import React from "react";

type BadgeVariant = "cyan" | "indigo" | "emerald" | "slate";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles = {
  cyan: "text-cyan-700 bg-cyan-50 border-cyan-200",
  indigo: "text-indigo-700 bg-indigo-50 border-indigo-200",
  emerald: "text-emerald-700 bg-emerald-50 border-emerald-200",
  slate: "text-stone-600 bg-stone-100 border-stone-250",
};

export default function Badge({
  children,
  variant = "slate",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono border ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
