// src/features/project-detail/view/simulators/quicknotes/QuickNotesPopup.tsx
"use client";

import React, { useState } from "react";

export interface Note {
  text: string;
  tag: string;
  color: string;
  pinned: boolean;
  archived: boolean;
  deleted: boolean;
  timestamp: string;
}

interface QuickNotesPopupProps {
  notes: Note[];
  onAddNote: (text: string, tag: string, color: string, pinned: boolean) => void;
  onDeleteNote: (idx: number) => void;
  onTogglePin: (idx: number) => void;
  onToggleArchive: (idx: number) => void;
}

export default function QuickNotesPopup({
  notes,
  onAddNote,
  onDeleteNote,
  onTogglePin,
  onToggleArchive,
}: QuickNotesPopupProps) {
  const [tab, setTab] = useState<"ACTIVE" | "ARCHIVE" | "TRASH" | "OPTIONS">("ACTIVE");
  const [inputText, setInputText] = useState("");
  const [selectedTag, setSelectedTag] = useState("Work");
  const [selectedColor, setSelectedColor] = useState("blue");
  const [isPinned, setIsPinned] = useState(false);
  const [backupLog, setBackupLog] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAddNote(inputText.trim(), selectedTag, selectedColor, isPinned);
    setInputText("");
    setIsPinned(false);
  };

  const handleExport = () => {
    const backupData = JSON.stringify(notes, null, 2);
    setBackupLog(`BACKUP CREATED: ${notes.length} note records serialised. Storage clean.`);
  };

  const filteredNotes = notes.filter((note) => {
    if (tab === "ACTIVE") return !note.archived && !note.deleted;
    if (tab === "ARCHIVE") return note.archived && !note.deleted;
    if (tab === "TRASH") return note.deleted;
    return false;
  });

  return (
    <div className="w-[320px] bg-white border border-slate-350 shadow-2xl flex flex-col font-sans text-xs h-full shrink-0">
      {/* Chrome Popup Header */}
      <div className="bg-slate-100 p-3 border-b border-slate-200 flex justify-between items-center shrink-0">
        <span className="font-bold text-slate-800 flex items-center gap-1">
          📝 Quick Notes Local <span className="text-[8px] font-normal text-slate-400 font-mono">v1.2</span>
        </span>
        <span className="text-[8px] text-emerald-600 font-mono font-bold">● OFFLINE ONLY</span>
      </div>

      {/* Tabs */}
      <div className="bg-slate-50 border-b border-slate-150 flex text-[9px] font-bold text-slate-500 shrink-0">
        {(["ACTIVE", "ARCHIVE", "TRASH", "OPTIONS"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-grow py-2 border-b-2 cursor-pointer transition-colors ${
              tab === t ? "border-blue-500 text-blue-600 bg-white" : "border-transparent hover:text-slate-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Workspace content */}
      <div className="flex-grow p-3 overflow-y-auto space-y-3.5 bg-slate-50">
        {tab === "ACTIVE" && (
          <>
            {/* Note submission Form */}
            <form onSubmit={handleSubmit} className="space-y-2 bg-white border border-slate-200 rounded p-2 shadow-xs">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type note or clip from webpage..."
                rows={2}
                className="w-full bg-[#f9fafb] border border-slate-250 rounded p-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 resize-none"
              />
              <div className="flex justify-between items-center text-[9px]">
                <div className="flex gap-1">
                  {["Work", "Personal", "Ideas"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                        selectedTag === tag ? "bg-blue-50 border-blue-400 text-blue-600" : "bg-white border-slate-200 text-slate-400"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1 px-2.5 rounded transition-colors cursor-pointer">
                  Add Note
                </button>
              </div>
            </form>
          </>
        )}

        {tab === "OPTIONS" ? (
          <div className="space-y-3 bg-white border border-slate-200 rounded p-3 shadow-xs">
            <h5 className="font-bold text-slate-700 uppercase text-[9px] tracking-wider border-b border-slate-100 pb-1">Backup Controls</h5>
            <p className="text-[10px] text-slate-500 leading-normal">Download extension data into a portable JSON backup file.</p>
            <button onClick={handleExport} className="w-full bg-slate-100 border border-slate-300 hover:bg-slate-200 font-bold py-1.5 rounded transition-colors cursor-pointer">
              Export Database
            </button>
            {backupLog && (
              <p className="text-[8px] font-mono text-emerald-600 bg-emerald-50 p-2 rounded border border-emerald-100 leading-normal">{backupLog}</p>
            )}
          </div>
        ) : (
          /* Notes listing */
          <div className="space-y-2">
            {filteredNotes.length === 0 ? (
              <div className="text-center text-slate-400 italic py-8 text-[10px]">No notes found in this category.</div>
            ) : (
              filteredNotes.map((note) => {
                // Find actual index in parent notes array
                const idx = notes.findIndex((n) => n === note);
                return (
                  <div key={idx} className="bg-white border border-slate-200 rounded p-2.5 space-y-2 shadow-xs group relative">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-1.5 text-[8px] font-mono font-bold">
                        <span className="px-1.5 py-0.2 bg-blue-50 border border-blue-100 rounded text-blue-600">{note.tag}</span>
                        <span className="text-slate-400">{note.timestamp}</span>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {tab !== "TRASH" && (
                          <button onClick={() => onTogglePin(idx)} className={`text-[10px] cursor-pointer ${note.pinned ? "text-amber-500" : "text-slate-300"}`} title="Pin note">📌</button>
                        )}
                        {tab !== "TRASH" && (
                          <button onClick={() => onToggleArchive(idx)} className="text-slate-400 hover:text-blue-500 text-[10px] cursor-pointer" title="Archive note">📥</button>
                        )}
                        <button onClick={() => onDeleteNote(idx)} className="text-slate-400 hover:text-red-500 text-[10px] cursor-pointer font-bold" title="Delete note">✕</button>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-relaxed font-serif break-words max-w-[280px]">
                      {note.text}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
