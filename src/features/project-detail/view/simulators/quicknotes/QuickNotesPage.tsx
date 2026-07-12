// src/features/project-detail/view/simulators/quicknotes/QuickNotesPage.tsx
"use client";

import React, { useState } from "react";

interface QuickNotesPageProps {
  onClip: (text: string) => void;
}

export default function QuickNotesPage({ onClip }: QuickNotesPageProps) {
  const [selectedText, setSelectedText] = useState("");
  const [floatingPos, setFloatingPos] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);

  const handleTextSelection = (e: React.MouseEvent) => {
    const text = window.getSelection()?.toString();
    if (text && text.trim().length > 0) {
      setSelectedText(text.trim());
      setFloatingPos({ x: e.clientX - 100, y: e.clientY - 45 });
      setShowTooltip(true);
    } else {
      setShowTooltip(false);
    }
  };

  const executeClip = () => {
    if (!selectedText) return;
    onClip(selectedText);
    setShowTooltip(false);
    window.getSelection()?.removeAllRanges();
  };

  return (
    <div
      onMouseUp={handleTextSelection}
      className="w-full bg-[#fbfbfb] p-5 rounded-l-xl border-r border-slate-200 overflow-y-auto max-h-[460px] text-slate-800 font-sans text-left space-y-4 relative"
    >
      <div className="border-b border-slate-200 pb-2">
        <span className="text-[9px] font-mono text-blue-600 font-bold uppercase tracking-wider">Tech Blog Weekly</span>
        <h4 className="text-sm font-bold text-slate-900 mt-1">Understanding Offline-First State Synchronization</h4>
      </div>

      <div className="space-y-3 text-[11px] leading-relaxed text-slate-650 font-serif">
        <p>
          Offline-first systems store mutations locally first using technologies like SQLite or IndexDB. This removes the dependency on consistent networks.
        </p>
        <p>
          Data privacy is also enhanced when zero API tunnels exist. Extensions that run strictly on client devices protect user cookies from tracking.
        </p>
        <p className="italic text-slate-400">
          Highlight any text on this page to trigger the Context Menu helper popup.
        </p>
      </div>

      {/* Simulated Context Menu Tooltip */}
      {showTooltip && (
        <button
          onClick={executeClip}
          style={{ top: `${floatingPos.y}px`, left: `${floatingPos.x}px` }}
          className="absolute bg-slate-900 text-white font-sans text-[10px] font-semibold py-1 px-2.5 rounded-lg shadow-lg hover:bg-blue-600 transition-colors z-20 cursor-pointer flex items-center gap-1 border border-slate-700"
        >
          <span>✂️</span> Clip to Quick Notes
        </button>
      )}
    </div>
  );
}
