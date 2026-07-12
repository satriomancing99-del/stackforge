// src/features/project-detail/view/simulators/nikahyuk/NikahYukCover.tsx
"use client";

import React from "react";

interface NikahYukCoverProps {
  guestName: string;
  onOpen: () => void;
}

export default function NikahYukCover({ guestName, onOpen }: NikahYukCoverProps) {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8 bg-[#fafaf9] border border-[#d4af37]/20 rounded-b-xl text-center space-y-6 font-serif min-h-[460px] relative overflow-hidden">
      {/* Background floral mock shape */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/5 rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#c5a059]/5 rounded-tr-full pointer-events-none" />

      <div className="space-y-2">
        <span className="text-[10px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">
          The Wedding of
        </span>
        <h3 className="text-3xl font-bold text-[#8c7a6b] italic my-2">
          Anwar & Lisa
        </h3>
        <p className="text-[10px] font-sans text-[#a39081] tracking-wider uppercase">18.10.2026</p>
      </div>

      <div className="bg-white border border-[#e8e4df] rounded-xl p-5 max-w-[260px] shadow-sm z-10 space-y-2">
        <span className="text-[9px] font-sans text-[#a39081] uppercase tracking-wider block">Special invitation for:</span>
        <h5 className="font-sans font-bold text-sm text-[#5a4a3a]">{guestName}</h5>
        <p className="text-[10px] text-[#8c7a6b] font-serif italic">We apologize for any spelling errors in guest names.</p>
      </div>

      <button
        onClick={onOpen}
        className="bg-[#c5a059] hover:bg-[#b45309] text-white font-sans font-semibold py-2 px-6 rounded-lg text-xs uppercase tracking-wider transition-all shadow-md z-10 cursor-pointer border border-[#c5a059]"
      >
        Open Invitation
      </button>
    </div>
  );
}
