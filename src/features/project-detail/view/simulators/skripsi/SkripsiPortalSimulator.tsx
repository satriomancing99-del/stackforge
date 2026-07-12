// src/features/project-detail/view/simulators/skripsi/SkripsiPortalSimulator.tsx
"use client";

import React, { useState } from "react";
import SkripsiWizard, { SkripsiData } from "./SkripsiWizard";
import SkripsiDashboard from "./SkripsiDashboard";

export default function SkripsiPortalSimulator() {
  const [screen, setScreen] = useState<"WIZARD" | "DASHBOARD">("WIZARD");
  const [submitData, setSubmitData] = useState<SkripsiData | null>(null);

  const handleSubmit = (data: SkripsiData) => {
    setSubmitData(data);
    setScreen("DASHBOARD");
  };

  const handleReset = () => {
    setSubmitData(null);
    setScreen("WIZARD");
  };

  return (
    <div className="w-full h-full min-h-[520px] bg-white flex flex-col font-sans text-xs text-slate-800 overflow-hidden select-none">

      {/* Institutional header branding */}
      <div className="bg-[#166534] border-b-[4px] border-[#eab308] px-5 py-3 flex items-center justify-between text-white shrink-0 shadow-sm">
        <div className="flex flex-col">
          <span className="font-bold text-[10px] tracking-wide uppercase">UNISMA THESIS PORTAL</span>
          <span className="text-[8px] text-[#eab308] font-semibold font-mono">UNIVERSITAS ISLAM MALANG</span>
        </div>
        <span className="text-[8px] px-2 py-0.5 bg-white/10 rounded font-mono font-bold">SECURE SSL</span>
      </div>

      {/* View Switcher */}
      <div className="flex-grow flex flex-col justify-between overflow-y-auto">
        {screen === "WIZARD" ? (
          <SkripsiWizard onSubmit={handleSubmit} />
        ) : (
          submitData && <SkripsiDashboard data={submitData} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
