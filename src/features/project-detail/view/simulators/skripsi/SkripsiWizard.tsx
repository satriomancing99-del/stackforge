// src/features/project-detail/view/simulators/skripsi/SkripsiWizard.tsx
"use client";

import React, { useState } from "react";

export interface SkripsiData {
  studentName: string;
  nim: string;
  thesisTitle: string;
  uploadedFile: string | null;
  status: "idle" | "success" | "warning" | "error";
  log: string;
}

interface SkripsiWizardProps {
  onSubmit: (data: SkripsiData) => void;
}

export default function SkripsiWizard({ onSubmit }: SkripsiWizardProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("Alif");
  const [title, setTitle] = useState("Offline-First Hybrid Architecture in Mobile POS Systems");
  const [file, setFile] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "warning" | "error">("idle");
  const [log, setLog] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const handleFileUpload = (fileName: string, type: "pdf" | "docx" | "exe") => {
    setFile(fileName);
    setIsScanning(true);
    setScanProgress(0);
    setStatus("idle");

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        if (type === "exe") {
          setStatus("error");
          setLog("SECURITY ALERT: Binary execution payload (.exe) blocked by byte-level magic number check.");
        } else if (type === "docx") {
          setStatus("warning");
          setLog("VALIDATION WARNING: Please export and upload your document as PDF format.");
        } else {
          setStatus("success");
          setLog("FILE VERIFIED: Magic Bytes [25 50 44 46] parsed. PDF structure clean. Ready for validation.");
        }
      }
    }, 100);
  };

  const handleNext = () => {
    if (step < 7) {
      setStep((s) => s + 1);
    } else {
      onSubmit({ studentName: name, nim: "21801081042", thesisTitle: title, uploadedFile: file, status, log });
    }
  };

  return (
    <div className="flex-grow p-5 flex flex-col justify-between overflow-y-auto bg-slate-50 font-sans text-xs text-slate-800 h-full min-h-[380px]">
      <div className="space-y-4">
        {/* Step Indicator Bar */}
        <div className="flex justify-between items-center text-[8px] font-bold text-[#166534] bg-[#f0fdf4] p-2 rounded border border-slate-200">
          <span>SUBMISSION PROGRESS: STEP {step} OF 7</span>
          <span className="font-mono">{Math.round((step / 7) * 100)}%</span>
        </div>

        {/* Wizard Form Sections */}
        {step === 1 && (
          <div className="space-y-3">
            <h5 className="font-bold text-slate-700 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1">Step 1: Student Credentials</h5>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Student Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-850 focus:outline-none focus:border-[#15803d]"
              />
            </div>
          </div>
        )}

        {step >= 2 && step <= 4 && (
          <div className="space-y-3">
            <h5 className="font-bold text-slate-700 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1">
              Step {step}: Thesis Details & Files
            </h5>
            {step === 2 && (
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Thesis Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-850 focus:outline-none focus:border-[#15803d]"
                />
              </div>
            )}
            {step > 2 && (
              <div className="space-y-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase block">Mock File Uploader (Chapter {step - 2 === 1 ? "1-3" : "4-5"}):</span>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => handleFileUpload(`ch${step-2}_virus.exe`, "exe")} className="py-1.5 bg-red-50 border border-red-200 hover:border-red-400 rounded text-red-650 font-bold cursor-pointer">thesis.exe</button>
                  <button onClick={() => handleFileUpload(`ch${step-2}_draft.docx`, "docx")} className="py-1.5 bg-yellow-50 border border-yellow-200 hover:border-yellow-400 rounded text-yellow-650 font-bold cursor-pointer">thesis.docx</button>
                  <button onClick={() => handleFileUpload(`ch${step-2}_clean.pdf`, "pdf")} className="py-1.5 bg-[#f0fdf4] border border-emerald-200 hover:border-[#15803d] rounded text-[#15803d] font-bold cursor-pointer">thesis.pdf</button>
                </div>
              </div>
            )}
          </div>
        )}

        {step >= 5 && step <= 7 && (
          <div className="space-y-3">
            <h5 className="font-bold text-slate-700 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1">
              Step {step}: final uploads
            </h5>
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase block">Upload {step === 5 ? "Full Document" : step === 6 ? "Journal Draft" : "Confirm Submit"}:</span>
              {step < 7 ? (
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => handleFileUpload("final_virus.exe", "exe")} className="py-1.5 bg-red-50 border border-red-200 hover:border-red-400 rounded text-red-650 font-bold cursor-pointer">payload.exe</button>
                  <button onClick={() => handleFileUpload("final_doc.docx", "docx")} className="py-1.5 bg-yellow-50 border border-yellow-200 hover:border-yellow-400 rounded text-yellow-650 font-bold cursor-pointer">final.docx</button>
                  <button onClick={() => handleFileUpload("final_doc.pdf", "pdf")} className="py-1.5 bg-[#f0fdf4] border border-emerald-200 hover:border-[#15803d] rounded text-[#15803d] font-bold cursor-pointer">final.pdf</button>
                </div>
              ) : (
                <p className="text-[10px] text-slate-500 leading-normal">Please confirm credentials and thesis uploads before final lock submission.</p>
              )}
            </div>
          </div>
        )}

        {/* Validation result log */}
        {file && (
          <div className="bg-white border border-slate-200 rounded p-2.5 space-y-1 mt-3 shadow-sm">
            {isScanning ? (
              <div className="space-y-1.5 font-mono text-[9px]">
                <div className="flex justify-between items-center text-slate-500 font-bold">
                  <span>Scanning payload: {file}</span>
                  <span className="text-[#15803d]">{scanProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-250">
                  <div
                    style={{ width: `${scanProgress}%` }}
                    className="bg-[#15803d] h-full transition-all duration-100"
                  />
                </div>
                <span className="text-[8px] text-[#15803d] animate-pulse block">⚙️ PIPELINE MAGIC BYTE SCANNING...</span>
              </div>
            ) : status !== "idle" ? (
              <>
                <div className="flex justify-between items-center text-[9px] font-mono font-bold">
                  <span>Uploaded: <span className="text-slate-650">{file}</span></span>
                  {status === "success" && <span className="text-[#15803d]">APPROVED</span>}
                  {status === "warning" && <span className="text-yellow-600">WARNING</span>}
                  {status === "error" && <span className="text-red-600">REJECTED</span>}
                </div>
                <p className={`text-[8px] font-mono leading-normal p-1.5 rounded ${
                  status === "success" ? "bg-emerald-50 text-[#15803d]" : status === "warning" ? "bg-yellow-50 text-yellow-750" : "bg-red-50 text-red-750"
                }`}>{log}</p>
              </>
            ) : null}
          </div>
        )}
      </div>

      {/* Nav Actions */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-200 shrink-0">
        <button
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="text-slate-500 hover:text-slate-800 transition-colors font-mono cursor-pointer font-bold"
        >
          &lt; Back
        </button>
        <button
          onClick={handleNext}
          className="bg-[#166534] hover:bg-[#15803d] text-white font-semibold py-1 px-4 rounded transition-colors cursor-pointer border border-[#166534]"
        >
          {step === 7 ? "Lock Submit" : "Next >"}
        </button>
      </div>
    </div>
  );
}
