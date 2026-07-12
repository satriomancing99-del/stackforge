// src/features/project-detail/view/simulators/skripsi/SkripsiDashboard.tsx
"use client";

import React, { useState } from "react";
import { SkripsiData } from "./SkripsiWizard";

interface SkripsiDashboardProps {
  data: SkripsiData;
  onReset: () => void;
}

export default function SkripsiDashboard({ data, onReset }: SkripsiDashboardProps) {
  const [isApproved, setIsApproved] = useState(false);
  const [checklist, setChecklist] = useState({
    nimVerify: true,
    fileSignature: data.status === "success",
    advisorApproved: false,
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApprove = () => {
    if (checklist.nimVerify && checklist.fileSignature && checklist.advisorApproved) {
      setIsApproved(true);
    }
  };

  return (
    <div className="flex-grow p-5 flex flex-col justify-between overflow-y-auto bg-slate-50 font-sans text-xs text-slate-800 h-full min-h-[380px]">
      <div className="space-y-4">
        {/* Header telemetry summary */}
        <div className="border-b border-slate-200 pb-2 flex justify-between items-center">
          <div>
            <h5 className="font-bold text-slate-700 uppercase text-[10px] tracking-wide">Validation Dashboard</h5>
            <span className="text-[8px] text-[#166534] font-semibold">Reviewer Evaluation Portal</span>
          </div>
          <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] ${
            isApproved ? "bg-emerald-100 text-emerald-800" : "bg-yellow-100 text-yellow-800"
          }`}>
            {isApproved ? "APPROVED" : "PENDING EVALUATION"}
          </span>
        </div>

        {/* Submitted Metadata */}
        <div className="bg-white border border-slate-200 rounded p-3 space-y-1.5 shadow-xs">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Submission Dossier</span>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>Student: <span className="font-bold text-slate-700">{data.studentName}</span></div>
            <div>NIM: <span className="font-mono text-slate-700">{data.nim}</span></div>
            <div className="col-span-2">Title: <span className="font-semibold text-slate-700">{data.thesisTitle}</span></div>
          </div>
        </div>

        {/* 10-point checklist mockup */}
        <div className="space-y-2">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Reviewer Checklist</span>
          <div className="bg-white border border-slate-200 rounded p-2.5 space-y-2 shadow-xs">
            <label className="flex items-center gap-2 cursor-pointer text-[10px]">
              <input
                type="checkbox"
                checked={checklist.nimVerify}
                onChange={() => toggleCheck("nimVerify")}
                className="rounded text-[#166534]"
              />
              <span>1. Valid NIM against UNISMA database</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-[10px]">
              <input
                type="checkbox"
                checked={checklist.fileSignature}
                disabled
                className="rounded text-[#166534] disabled:opacity-60 cursor-not-allowed"
              />
              <span>2. PDF magic bytes verification status</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-[10px]">
              <input
                type="checkbox"
                checked={checklist.advisorApproved}
                onChange={() => toggleCheck("advisorApproved")}
                className="rounded text-[#166534]"
              />
              <span>3. Advisor digital approval signature verified</span>
            </label>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 pt-4 border-t border-slate-200 shrink-0">
        <button
          onClick={onReset}
          className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-750 font-bold py-1.5 rounded transition-colors cursor-pointer border border-slate-200"
        >
          Reset Wizard
        </button>
        <button
          onClick={handleApprove}
          disabled={isApproved || !(checklist.nimVerify && checklist.fileSignature && checklist.advisorApproved)}
          className="flex-grow bg-[#166534] hover:bg-[#15803d] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-1.5 rounded transition-colors cursor-pointer border border-[#166534] disabled:border-slate-200"
        >
          {isApproved ? "Approved ✓" : "Issue Approval"}
        </button>
      </div>
    </div>
  );
}
