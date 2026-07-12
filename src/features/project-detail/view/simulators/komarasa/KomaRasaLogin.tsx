// src/features/project-detail/view/simulators/komarasa/KomaRasaLogin.tsx
"use client";

import React, { useState } from "react";

interface KomaRasaLoginProps {
  onLoginSuccess: (role: "CASHIER" | "ADMIN") => void;
}

export default function KomaRasaLogin({ onLoginSuccess }: KomaRasaLoginProps) {
  const [pin, setPin] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleKeyPress = (num: string) => {
    setErrorMsg("");
    if (pin.length >= 4) return;
    setPin((prev) => prev + num);
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setPin("");
    setErrorMsg("");
  };

  const handleEnter = () => {
    if (pin === "1234") {
      onLoginSuccess("CASHIER");
    } else if (pin === "9999") {
      onLoginSuccess("ADMIN");
    } else {
      setErrorMsg("Incorrect PIN. Use 1234 (Cashier) or 9999 (Admin)");
      setPin("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-full py-6 px-4 bg-[#1c120c] font-sans">
      <div className="text-center space-y-2 mt-4">
        <span className="text-[30px]">☕</span>
        <h4 className="text-sm font-bold text-[#f5ebe0] uppercase tracking-wider">KomaRasa Login</h4>
        <p className="text-[10px] text-[#8d7b70]">Enter PIN to access Point of Sale</p>
      </div>

      <div className="w-full space-y-4">
        {/* PIN Dots */}
        <div className="flex justify-center gap-4 py-2">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`w-3.5 h-3.5 rounded-full border border-[#4a2e1b] transition-all ${
                pin.length > idx ? "bg-[#d97706]" : "bg-[#2d1b10]"
              }`}
            />
          ))}
        </div>

        {errorMsg && (
          <p className="text-[9px] text-red-400 text-center font-mono">{errorMsg}</p>
        )}

        {/* Tactile PIN Pad Grid */}
        <div className="grid grid-cols-3 gap-2.5 max-w-[210px] mx-auto">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num)}
              className="w-14 h-14 rounded-full bg-[#2d1b10] border border-[#4a2e1b] hover:border-[#d97706]/40 text-[#f5ebe0] font-bold text-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleClear}
            className="w-14 h-14 rounded-full bg-[#3d2616] text-[#8d7b70] font-semibold text-[10px] uppercase flex items-center justify-center cursor-pointer"
          >
            Clear
          </button>
          <button
            onClick={() => handleKeyPress("0")}
            className="w-14 h-14 rounded-full bg-[#2d1b10] border border-[#4a2e1b] hover:border-[#d97706]/40 text-[#f5ebe0] font-bold text-sm flex items-center justify-center cursor-pointer"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="w-14 h-14 rounded-full bg-[#3d2616] text-[#8d7b70] font-semibold text-[10px] uppercase flex items-center justify-center cursor-pointer"
          >
            Del
          </button>
        </div>

        <button
          onClick={handleEnter}
          disabled={pin.length < 4}
          className="w-full bg-[#d97706] disabled:bg-[#3d2616] text-[#1c120c] disabled:text-[#8d7b70] font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
        >
          Enter POS Workspace
        </button>
      </div>
    </div>
  );
}
