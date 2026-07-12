// src/app/projects/[projectId]/page.tsx
"use client";

import React, { use } from "react";
import Link from "next/link";
import { PROJECTS_DATA } from "@/shared/data/projects";
import { CASE_STUDIES_DATA } from "@/features/project-detail/model/projectDetail.model";
import Container from "@/shared/components/Container";
import Badge from "@/shared/components/Badge";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default function ProjectDetailPage({ params }: PageProps) {
  const { projectId } = use(params);

  const project = PROJECTS_DATA.find((p) => p.id === projectId);
  const caseStudy = CASE_STUDIES_DATA[projectId];

  if (!project || !caseStudy) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#fafaf7] font-sans">
        <h3 className="text-xl font-bold text-stone-900">Project Not Found</h3>
        <Link href="/" className="mt-4 text-cyan-600 hover:underline">Return Home</Link>
      </div>
    );
  }

  // Resolve brand highlight color class
  const getBrandColorClass = (id: string) => {
    if (id === "komarasa") return "text-amber-700 border-amber-600/20 bg-amber-50";
    if (id === "nikahyuk") return "text-[#c5a059] border-[#d4af37]/20 bg-[#fafaf7]";
    if (id === "quick-notes") return "text-purple-700 border-purple-200 bg-purple-50";
    return "text-emerald-700 border-emerald-250 bg-emerald-50";
  };

  const getBrandButtonClass = (id: string) => {
    if (id === "komarasa") return "bg-amber-700 hover:bg-amber-800 text-white";
    if (id === "nikahyuk") return "bg-[#d4af37] hover:bg-[#c5a059] text-stone-900 font-semibold";
    if (id === "quick-notes") return "bg-purple-600 hover:bg-purple-700 text-white";
    return "bg-emerald-600 hover:bg-emerald-700 text-white";
  };

  const brandColor = getBrandColorClass(project.id);
  const brandButton = getBrandButtonClass(project.id);

  return (
    <div className="min-h-screen bg-[#fafaf7] text-stone-900 font-sans pb-24 select-none">
      {/* Top sticky back bar */}
      <div className="sticky top-0 bg-[#fafaf7]/85 backdrop-blur-md border-b border-stone-200 py-4 px-6 flex items-center justify-between z-20">
        <Link href="/" className="text-xs font-mono text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-1.5 font-semibold">
          ← Back to Studio
        </Link>
        <span className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-widest">
          Product Engineering Case Study
        </span>
      </div>

      <Container className="max-w-3xl mt-12 space-y-16">
        {/* 1. Hero */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className={`inline-block px-2.5 py-0.5 border rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${brandColor}`}>
              {project.category}
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-stone-900 tracking-tight">
              {project.title}
            </h1>
          </div>
          <p className="text-lg text-stone-650 leading-relaxed font-sans font-medium">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technology.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </section>

        {/* 2. Problem */}
        <section className="space-y-3 pt-6 border-t border-stone-200">
          <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest font-bold">
            01 / Understand the Problem
          </h4>
          <div className="space-y-4">
            <p className="text-base text-stone-700 leading-relaxed font-sans bg-red-50/20 border-l-2 border-red-200 pl-4 py-1">
              <strong>User Problem:</strong> {caseStudy.problem}
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              <strong>Business Impact:</strong> Delays validation metrics, introduces data leaks, or creates system downtime.
            </p>
          </div>
        </section>

        {/* 3. Solution */}
        <section className="space-y-3 pt-6 border-t border-stone-200">
          <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest font-bold">
            02 / Technical Solution & Approach
          </h4>
          <p className="text-base text-stone-700 leading-relaxed font-sans bg-emerald-50/20 border-l-2 border-emerald-300 pl-4 py-1">
            {caseStudy.solution}
          </p>
        </section>

        {/* 4. Architecture */}
        <section className="space-y-3 pt-6 border-t border-stone-200">
          <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest font-bold">
            03 / Decoupled Architecture
          </h4>
          <p className="text-sm text-stone-650 leading-relaxed">
            {caseStudy.architecture}
          </p>
        </section>

        {/* 5. Features */}
        <section className="space-y-3 pt-6 border-t border-stone-200">
          <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest font-bold">
            04 / MVP Capabilities
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-xs text-stone-600">
                <span className="text-[#10b981] font-bold">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Engineering Decisions */}
        <section className="space-y-3 pt-6 border-t border-stone-200">
          <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest font-bold">
            05 / Engineering Decisions
          </h4>
          <p className="text-sm text-stone-650 leading-relaxed">
            {caseStudy.technologyDescription}
          </p>
        </section>

        {/* 7. Demo CTA */}
        <section className="pt-10 border-t border-stone-200">
          <div className="bg-stone-100 rounded-2xl border border-stone-200 p-8 text-center space-y-4">
            <h4 className="text-xl font-heading font-bold text-stone-900">
              Ready to experience {project.title}?
            </h4>
            <p className="text-sm text-stone-600 max-w-md mx-auto">
              Launch the live sandboxed interactive simulator in your browser.
            </p>
            <div className="pt-2">
              <Link
                href={`/projects/${project.id}/demo`}
                className={`inline-block px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm ${brandButton}`}
              >
                Launch Live Demo →
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
