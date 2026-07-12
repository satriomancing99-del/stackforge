// src/features/projects/view/ProjectListView.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { useProjectsViewModel } from "../viewmodel/useProjectsViewModel";
import ProjectCardView from "./ProjectCardView";
import Container from "@/shared/components/Container";
import AnimatedWrapper from "@/shared/components/AnimatedWrapper";

export default function ProjectListView() {
  const { projects, categories, selectedCategory, selectCategory } =
    useProjectsViewModel();

  return (
    <section id="projects" className="py-24 bg-[#fafaf7] border-b border-stone-200 relative">
      {/* Background glow visual accent */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        {/* Section Header */}
        <AnimatedWrapper animation="slide-up" className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-cyan-600 uppercase tracking-widest">
            Portfolio
          </h2>
          <h3 className="mt-2 text-3xl sm:text-5xl font-heading font-bold text-stone-900 tracking-tight">
            Case Studies & Projects
          </h3>
          <p className="mt-4 text-stone-600 font-sans leading-relaxed">
            Explore a curated selection of digital products built with strict compliance metrics, robust backend infrastructures, and native environments.
          </p>
        </AnimatedWrapper>

        {/* Filter Navigation Bar */}
        <AnimatedWrapper animation="fade" className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => selectCategory(category)}
              className="relative px-4 py-1.5 rounded-full text-xs font-mono border border-stone-250 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer focus:outline-none"
            >
              {selectedCategory === category && (
                <motion.span
                  layoutId="activeCategory"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-cyan-50 border border-cyan-250 rounded-full"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </AnimatedWrapper>

        {/* Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedWrapper
              key={project.id}
              animation="slide-up"
              delay={index * 0.1}
            >
              <ProjectCardView project={project} />
            </AnimatedWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
