// src/app/projects/[projectId]/demo/page.tsx
"use client";

import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import KomaRasaSimulator from "@/features/project-detail/view/simulators/KomaRasaSimulator";
import NikahYukSimulator from "@/features/project-detail/view/simulators/NikahYukSimulator";
import QuickNotesSimulator from "@/features/project-detail/view/simulators/QuickNotesSimulator";
import SkripsiPortalSimulator from "@/features/project-detail/view/simulators/SkripsiPortalSimulator";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default function ProjectDemoPage({ params }: PageProps) {
  const { projectId } = use(params);
  const router = useRouter();
  const [scale, setScale] = useState(1);

  // Dynamic scaling for KomaRasa POS to prevent outer scrollbars
  useEffect(() => {
    if (projectId !== "komarasa") return;
    const handleResize = () => {
      const height = window.innerHeight;
      if (height < 900) {
        setScale(Math.max(0.4, (height - 60) / 844));
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [projectId]);

  const handleBack = () => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col relative bg-stone-950 font-sans select-none">
      {/* Dynamic Header based on project branding */}
      <div className={`px-6 py-3 border-b shrink-0 flex justify-between items-center z-10 ${
        projectId === "komarasa"
          ? "bg-[#2d1b10] border-[#3d2616] text-[#f5ebe0]"
          : projectId === "nikahyuk"
          ? "bg-[#f5f3f0] border-[#e8e4df] text-[#5a4a3a]"
          : projectId === "skripsi-portal"
          ? "bg-[#166534] border-b-[4px] border-[#eab308] text-white"
          : "bg-slate-100 border-slate-350 text-slate-800"
      }`}>
        <div className="flex flex-col">
          <span className="text-[9px] font-mono opacity-80 uppercase tracking-widest">
            Dedicated Sandbox Environment
          </span>
          <h4 className="text-xs font-bold uppercase tracking-wider mt-0.5">
            {projectId === "komarasa" && "KomaRasa POS Live Demo"}
            {projectId === "nikahyuk" && "NikahYuk! Invitation Showcase"}
            {projectId === "quick-notes" && "Quick Notes Browser Extension"}
            {projectId === "skripsi-portal" && "UNISMA Thesis Portal"}
          </h4>
        </div>
        <button
          onClick={handleBack}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
            projectId === "komarasa"
              ? "bg-[#3d2616] border-[#4a2e1b] hover:bg-[#4a2e1b] text-[#f5ebe0]"
              : projectId === "nikahyuk"
              ? "bg-white border-[#e8e4df] hover:bg-[#fafaf9] text-[#8c7a6b]"
              : projectId === "skripsi-portal"
              ? "bg-white/10 border-white/20 hover:bg-white/20 text-white"
              : "bg-white border-slate-300 hover:bg-slate-50 text-slate-700"
          }`}
        >
          ← Return to Details
        </button>
      </div>

      {/* Main Workspace Workspace */}
      <div className="flex-grow flex items-center justify-center overflow-hidden bg-stone-900/40 relative">
        {projectId === "komarasa" && (
          <div
            style={{ transform: `scale(${scale})` }}
            className="transition-transform duration-100 shrink-0"
          >
            <KomaRasaSimulator />
          </div>
        )}
        {projectId === "nikahyuk" && (
          <div className="w-full h-full">
            <NikahYukSimulator />
          </div>
        )}
        {projectId === "quick-notes" && (
          <div className="w-full h-full p-4 flex items-center justify-center">
            <QuickNotesSimulator />
          </div>
        )}
        {projectId === "skripsi-portal" && (
          <div className="w-full h-full">
            <SkripsiPortalSimulator />
          </div>
        )}
      </div>
    </div>
  );
}
