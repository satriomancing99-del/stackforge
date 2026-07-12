// src/features/technology/view/TechnologyView.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTechnologyViewModel } from "../viewmodel/useTechnologyViewModel";
import Container from "@/shared/components/Container";
import Card from "@/shared/components/Card";
import AnimatedWrapper from "@/shared/components/AnimatedWrapper";

const techToProjectsMap: Record<string, string[]> = {
  "React 19": ["nikahyuk"],
  "Next.js": ["stackforge"],
  "TypeScript": ["nikahyuk"],
  "Tailwind CSS": ["nikahyuk"],
  "Framer Motion": ["nikahyuk"],
  "Spring Boot": ["skripsi-portal"],
  "Java 17": ["skripsi-portal"],
  "PostgreSQL": ["skripsi-portal"],
  "Cloudflare Workers": ["nikahyuk"],
  "Kotlin": ["komarasa"],
  "Jetpack Compose": ["komarasa"],
  "Room DB": ["komarasa"],
  "Docker": ["skripsi-portal"],
  "Git": ["komarasa", "nikahyuk", "quick-notes", "skripsi-portal"],
  "MinIO S3": ["skripsi-portal"],
};

export default function TechnologyView() {
  const { technologies, categories, selectedCategory, selectCategory } =
    useTechnologyViewModel();
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const projects = [
    { id: "komarasa", name: "KomaRasa POS" },
    { id: "nikahyuk", name: "NikahYuk!" },
    { id: "quick-notes", name: "Quick Notes" },
    { id: "skripsi-portal", name: "UNISMA Portal" },
  ];

  const activeProjectIds = hoveredTech ? techToProjectsMap[hoveredTech] || [] : [];

  return (
    <section id="tech-stack" className="py-24 bg-[#fafaf7] border-b border-stone-200 relative">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-cyan-600 uppercase tracking-widest">
            Capabilities
          </h2>
          <h3 className="mt-2 text-3xl sm:text-5xl font-heading font-bold text-stone-900 tracking-tight">
            Technology Stack
          </h3>
          <p className="mt-4 text-stone-600 font-sans leading-relaxed">
            Hover over a technology block to visualize the active engineering dependency pipelines mapping into project repositories.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => selectCategory(category)}
              className="relative px-4 py-1.5 rounded-full text-xs font-mono border border-stone-250 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer focus:outline-none"
            >
              {selectedCategory === category && (
                <motion.span
                  layoutId="activeTechCategory"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-cyan-50 border border-cyan-200 rounded-full"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
            >
              <Card interactive className="group flex flex-col items-center text-center p-6 bg-white/60 border border-stone-200 cursor-pointer shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center font-mono font-bold text-stone-550 group-hover:border-cyan-500/50 group-hover:text-cyan-700 transition-all duration-300 transform group-hover:rotate-6 mb-4">
                  {tech.iconText}
                </div>
                <span className="text-sm font-heading font-semibold text-stone-800 group-hover:text-stone-950 transition-colors">
                  {tech.name}
                </span>
                <span className="mt-1 text-[10px] font-mono text-stone-500">
                  {tech.level}
                </span>
              </Card>
            </div>
          ))}
        </div>

        {/* Dependency Relationship Graph visualizer */}
        <div className="mt-16 pt-8 border-t border-stone-200 space-y-4">
          <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest text-center block font-bold">
            Project Dependency Pipeline Map
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {projects.map((proj) => {
              const isActive = activeProjectIds.includes(proj.id);
              return (
                <div
                  key={proj.id}
                  className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                    isActive
                      ? "bg-cyan-50 border-cyan-200 text-cyan-800 shadow-sm"
                      : "bg-white/40 border-stone-200 text-stone-400"
                  }`}
                >
                  <span className="text-xs font-heading font-semibold block">{proj.name}</span>
                  <span className="text-[8px] font-mono uppercase tracking-wider block mt-1">
                    {isActive ? "🔗 PIPELINE ACTIVE" : "● OFFLINE"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
