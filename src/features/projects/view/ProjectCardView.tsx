// src/features/projects/view/ProjectCardView.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Project } from "../model/project.model";
import Card from "@/shared/components/Card";
import Badge from "@/shared/components/Badge";

interface ProjectCardViewProps {
  project: Project;
}

export default function ProjectCardView({
  project,
}: ProjectCardViewProps) {
  // Helper to resolve tag color variant
  const getBadgeVariant = (tech: string) => {
    const t = tech.toLowerCase();
    if (t === "kotlin" || t === "react 19" || t === "javascript") return "cyan";
    if (t === "java 17" || t === "spring boot" || t === "docker") return "indigo";
    if (t === "sqlite" || t === "postgresql" || t === "flyway") return "emerald";
    return "slate";
  };

  const getBrandStyles = (id: string) => {
    switch (id) {
      case "komarasa":
        return {
          borderClass: "border-amber-700/20 hover:border-amber-600/50 hover:shadow-md",
          textClass: "text-amber-700",
          bulletClass: "bg-amber-600/50",
          buttonClass: "!bg-amber-700 hover:!bg-amber-800 text-[#f5ebe0] border-none shadow-sm",
        };
      case "nikahyuk":
        return {
          borderClass: "border-[#d4af37]/20 hover:border-[#d4af37]/60 hover:shadow-md",
          textClass: "text-[#c5a059]",
          bulletClass: "bg-[#d4af37]/50",
          buttonClass: "!bg-[#d4af37] hover:!bg-[#c5a059] text-stone-900 border-none shadow-sm font-semibold",
        };
      case "quick-notes":
        return {
          borderClass: "border-purple-200 hover:border-purple-500/50 hover:shadow-md",
          textClass: "text-purple-700",
          bulletClass: "bg-purple-600/50",
          buttonClass: "!bg-purple-600 hover:!bg-purple-700 text-white border-none shadow-sm",
        };
      case "skripsi-portal":
        return {
          borderClass: "border-emerald-200 hover:border-emerald-500/50 hover:shadow-md",
          textClass: "text-emerald-700",
          bulletClass: "bg-emerald-600/50",
          buttonClass: "!bg-emerald-600 hover:!bg-emerald-700 text-white border-none shadow-sm",
        };
      default:
        return {
          borderClass: "border-stone-200 hover:border-cyan-500/30 hover:shadow-md",
          textClass: "text-cyan-700",
          bulletClass: "bg-cyan-600/50",
          buttonClass: "!bg-cyan-650 hover:!bg-cyan-750 text-white border-none",
        };
    }
  };

  const brand = getBrandStyles(project.id);

  return (
    <Card interactive className={`flex flex-col justify-between h-full bg-white/60 shadow-sm border ${brand.borderClass}`}>
      <div>
        {/* Category capsule */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-mono uppercase tracking-widest ${brand.textClass}`}>
            {project.category}
          </span>
          <span className={`w-1.5 h-1.5 rounded-full ${brand.bulletClass}`} />
        </div>

        {/* Title */}
        <h4 className="text-xl font-heading font-bold text-stone-900">
          {project.title}
        </h4>

        {/* Description */}
        <p className="mt-3 text-sm text-stone-650 font-sans leading-relaxed">
          {project.description}
        </p>

        {/* Technology Badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technology.map((tech) => (
            <Badge key={tech} variant={getBadgeVariant(tech)}>
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 pt-4 border-t border-stone-150 flex items-center justify-end gap-3 font-sans">
        <Link
          href={`/projects/${project.id}/demo`}
          className={`py-1.5 px-3.5 text-xs rounded-lg cursor-pointer transition-colors ${brand.buttonClass}`}
        >
          Demo
        </Link>
        <Link
          href={`/projects/${project.id}`}
          className="py-1.5 px-3.5 text-xs rounded-lg cursor-pointer border border-stone-300 hover:border-stone-400 text-stone-850 bg-transparent hover:bg-stone-50 transition-colors font-medium"
        >
          Details
        </Link>
      </div>
    </Card>
  );
}
