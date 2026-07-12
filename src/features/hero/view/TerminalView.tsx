// src/features/hero/view/TerminalView.tsx
"use client";

import React from "react";
import { useTerminalViewModel } from "../viewmodel/useTerminalViewModel";

export default function TerminalView() {
  const { history, inputVal, setInputVal, terminalEndRef, handleFormSubmit } =
    useTerminalViewModel();

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl border border-stone-800 bg-[#1c1917] shadow-xl overflow-hidden backdrop-blur-md text-left flex flex-col h-64 font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="bg-stone-900 px-4 py-2 border-b border-stone-800 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-stone-400 text-[10px] font-sans">developer@stackforge: ~</span>
        <div className="w-12" />
      </div>

      {/* Output Console History */}
      <div className="p-4 flex-grow overflow-y-auto space-y-2 select-text">
        {history.map((line, idx) => (
          <div
            key={idx}
            className={`leading-relaxed whitespace-pre-wrap ${
              line.type === "input"
                ? "text-slate-200 font-semibold"
                : line.type === "error"
                ? "text-red-450 font-medium"
                : line.type === "system"
                ? "text-cyan-400"
                : "text-slate-400"
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Prompt Footer */}
      <form
        onSubmit={handleFormSubmit}
        className="px-4 py-2 bg-stone-900/30 border-t border-stone-800 flex items-center gap-2"
      >
        <span className="text-cyan-400 font-bold shrink-0">visitor@stackforge &gt;</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-grow bg-transparent text-slate-100 border-none outline-none focus:ring-0 p-0"
          placeholder="type help..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
