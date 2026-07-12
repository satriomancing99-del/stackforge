// src/features/project-detail/view/simulators/quicknotes/QuickNotesSimulator.tsx
"use client";

import React, { useState } from "react";
import QuickNotesPage from "./QuickNotesPage";
import QuickNotesPopup, { Note } from "./QuickNotesPopup";

export default function QuickNotesSimulator() {
  const [notes, setNotes] = useState<Note[]>([
    { text: "Offline-first systems store mutations locally first using SQLite or IndexDB.", tag: "Work", color: "blue", pinned: false, archived: false, deleted: false, timestamp: "10:14 AM" },
    { text: "Highlight text on the left webpage to clip it instantly into this extension!", tag: "Ideas", color: "purple", pinned: false, archived: false, deleted: false, timestamp: "09:30 AM" },
  ]);

  const handleAddNote = (text: string, tag: string, color: string, pinned: boolean) => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newNote: Note = {
      text,
      tag,
      color,
      pinned,
      archived: false,
      deleted: false,
      timestamp: time,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleClipNote = (text: string) => {
    handleAddNote(text, "Ideas", "blue", false);
  };

  const handleDeleteNote = (idx: number) => {
    setNotes((prev) => {
      const target = prev[idx];
      // If already deleted (in Trash), remove permanently. Otherwise move to Trash.
      if (target.deleted) {
        return prev.filter((_, i) => i !== idx);
      }
      return prev.map((note, i) => (i === idx ? { ...note, deleted: true } : note));
    });
  };

  const handleTogglePin = (idx: number) => {
    setNotes((prev) =>
      prev.map((note, i) => (i === idx ? { ...note, pinned: !note.pinned } : note))
    );
  };

  const handleToggleArchive = (idx: number) => {
    setNotes((prev) =>
      prev.map((note, i) => (i === idx ? { ...note, archived: !note.archived } : note))
    );
  };

  return (
    <div className="w-full min-h-[520px] bg-slate-100 rounded-xl border border-slate-350 shadow-2xl flex flex-col font-sans relative select-none">
      {/* Laptop browser header mockup */}
      <div className="bg-slate-200 px-4 py-2.5 border-b border-slate-300 flex items-center justify-between gap-4 shrink-0 rounded-t-xl">
        <div className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="bg-white border border-slate-300 rounded px-3 py-1 text-[9px] text-slate-500 flex-grow text-left font-mono truncate max-w-md">
          https://techblogweekly.org/posts/understanding-offline-first-sync
        </div>
        <span className="text-[10px] text-slate-600 font-bold shrink-0 pr-2">📝 EXTENSION READY</span>
      </div>

      {/* Main split viewport layout */}
      <div className="flex-grow flex overflow-hidden">
        {/* Left webpage reader */}
        <QuickNotesPage onClip={handleClipNote} />

        {/* Right extension popup panel */}
        <QuickNotesPopup
          notes={notes}
          onAddNote={handleAddNote}
          onDeleteNote={handleDeleteNote}
          onTogglePin={handleTogglePin}
          onToggleArchive={handleToggleArchive}
        />
      </div>
    </div>
  );
}
