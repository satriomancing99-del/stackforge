// src/shared/components/Section.tsx
import React from "react";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export default function Section({ children, id, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 relative overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}
