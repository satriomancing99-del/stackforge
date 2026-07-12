// src/features/project-detail/view/simulators/nikahyuk/NikahYukSimulator.tsx
"use client";

import React, { useState } from "react";
import NikahYukCover from "./NikahYukCover";
import NikahYukContent from "./NikahYukContent";

export default function NikahYukSimulator() {
  const [screen, setScreen] = useState<"COVER" | "CONTENT">("COVER");
  const [guestName, setGuestName] = useState("Alice & Partner");
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full h-full min-h-[520px] bg-[#fafaf9] flex flex-col font-serif relative select-none">
      {/* Floating Guest Selector Overlay */}
      <div className="absolute top-4 right-4 z-20 flex gap-2 font-sans">
        <select
          value={guestName}
          onChange={(e) => {
            setGuestName(e.target.value);
            setScreen("COVER");
          }}
          className="bg-[#fafaf9] border border-[#d4af37]/40 rounded-lg text-[10px] text-[#8c7a6b] px-2.5 py-1 focus:outline-none shadow-md cursor-pointer font-semibold"
        >
          <option value="Alice & Partner">Guest: Alice & Partner</option>
          <option value="Mr. Bob Miller">Guest: Mr. Bob Miller</option>
          <option value="Charlie (Developer)">Guest: Charlie (Developer)</option>
        </select>
      </div>

      {/* Screen container (covers or contents) */}
      <div className="flex-grow flex flex-col justify-between overflow-y-auto">
        {screen === "COVER" ? (
          <NikahYukCover guestName={guestName} onOpen={() => setScreen("CONTENT")} />
        ) : (
          <NikahYukContent guestName={guestName} onBack={() => setScreen("COVER")} />
        )}
      </div>
    </div>
  );
}
