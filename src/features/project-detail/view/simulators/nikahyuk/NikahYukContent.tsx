// src/features/project-detail/view/simulators/nikahyuk/NikahYukContent.tsx
"use client";

import React, { useState } from "react";

interface Wish {
  name: string;
  message: string;
  status: "attending" | "absent";
  time: string;
}

interface NikahYukContentProps {
  guestName: string;
  onBack: () => void;
}

export default function NikahYukContent({ guestName, onBack }: NikahYukContentProps) {
  const [rsvpStatus, setRsvpStatus] = useState<"attending" | "absent">("attending");
  const [guestCount, setGuestCount] = useState(1);
  const [wishMsg, setWishMsg] = useState("");
  const [wishes, setWishes] = useState<Wish[]>([
    { name: "Mr. Miller", message: "Congratulations! Wishing you both a lifetime of happiness.", status: "attending", time: "Just now" },
    { name: "Bob", message: "So sorry I cannot make it, sending warm wishes from Bali!", status: "absent", time: "1 hour ago" },
  ]);
  const [showGift, setShowGift] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishMsg.trim()) return;

    const newWish: Wish = {
      name: guestName,
      message: wishMsg.trim(),
      status: rsvpStatus,
      time: "Just now",
    };

    setWishes((prev) => [newWish, ...prev]);
    setWishMsg("");
  };

  const handleCopy = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex-grow p-6 bg-[#fafaf9] border border-[#d4af37]/20 rounded-b-xl space-y-8 font-serif text-[#5a4a3a] overflow-y-auto max-h-[500px]">
      {/* Back button */}
      <button onClick={onBack} className="text-[10px] font-sans text-[#a39081] hover:text-[#c5a059] uppercase tracking-wider font-bold transition-colors cursor-pointer border-none bg-transparent">
        &lt; Back to Cover
      </button>

      {/* Profiles */}
      <div className="text-center space-y-3">
        <h4 className="text-lg font-bold text-[#8c7a6b] border-b border-[#e8e4df] pb-1 uppercase tracking-wide font-sans text-xs">The Happy Couple</h4>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="bg-white p-3 rounded-lg border border-[#e8e4df]">
            <span className="text-2xl">🤵</span>
            <div className="font-bold text-xs mt-1 text-[#8c7a6b]">Muhammad Anwar</div>
            <p className="text-[9px] text-[#a39081] mt-1 leading-normal font-sans">Son of Mr. Ridwan & Mrs. Salma</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-[#e8e4df]">
            <span className="text-2xl">👰</span>
            <div className="font-bold text-xs mt-1 text-[#8c7a6b]">Lisa Anggraini</div>
            <p className="text-[9px] text-[#a39081] mt-1 leading-normal font-sans">Daughter of Mr. Ahmad & Mrs. Yuni</p>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="text-center space-y-2 bg-[#f5f3f0] p-4 rounded-xl border border-[#e8e4df]">
        <h4 className="font-bold text-[#8c7a6b] font-sans text-xs uppercase tracking-wide">Event Schedules</h4>
        <div className="text-[10px] text-[#8c7a6b] leading-relaxed">
          <div className="font-bold text-[#5a4a3a] text-xs">Holy Matrimony</div>
          <div>09:00 AM - 10:30 AM</div>
          <div className="mt-2 font-bold text-[#5a4a3a] text-xs">Wedding Reception</div>
          <div>11:00 AM - 02:00 PM</div>
          <div className="mt-1 font-sans text-[#a39081] text-[9px]">Gran Melia Hall, Jakarta</div>
        </div>
      </div>

      {/* RSVP Form */}
      <div className="bg-white border border-[#e8e4df] rounded-xl p-4 space-y-4 shadow-sm">
        <h4 className="font-bold text-[#8c7a6b] font-sans text-xs uppercase tracking-wide border-b border-[#e8e4df] pb-1.5">Confirm RSVP</h4>
        <form onSubmit={handleSendWish} className="space-y-3 font-sans text-[10px]">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRsvpStatus("attending")}
              className={`py-1.5 rounded font-bold uppercase transition-colors cursor-pointer border ${
                rsvpStatus === "attending" ? "bg-[#c5a059] border-[#c5a059] text-white" : "bg-white border-[#e8e4df] text-[#8c7a6b]"
              }`}
            >
              Attending
            </button>
            <button
              type="button"
              onClick={() => setRsvpStatus("absent")}
              className={`py-1.5 rounded font-bold uppercase transition-colors cursor-pointer border ${
                rsvpStatus === "absent" ? "bg-[#c5a059] border-[#c5a059] text-white" : "bg-white border-[#e8e4df] text-[#8c7a6b]"
              }`}
            >
              Absent
            </button>
          </div>

          {rsvpStatus === "attending" && (
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-[#a39081] uppercase">Number of Guests</label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full bg-[#fcfbfa] border border-[#e8e4df] rounded p-1.5 text-xs text-[#5a4a3a] focus:outline-none"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} Person(s)</option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[9px] font-bold text-[#a39081] uppercase">Blessing Wishes</label>
            <textarea
              value={wishMsg}
              onChange={(e) => setWishMsg(e.target.value)}
              placeholder="Leave your warm greetings..."
              rows={2}
              className="w-full bg-[#fcfbfa] border border-[#e8e4df] rounded p-2 text-xs text-[#5a4a3a] focus:outline-none resize-none font-serif"
            />
          </div>

          <button type="submit" className="w-full bg-[#8c7a6b] hover:bg-[#726255] text-white font-bold py-2 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer">
            Submit Wishes
          </button>
        </form>
      </div>

      {/* Live Wishes Feed */}
      <div className="space-y-3">
        <h4 className="font-bold text-[#8c7a6b] font-sans text-xs uppercase tracking-wide border-b border-[#e8e4df] pb-1.5">Guestbook Feed</h4>
        <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
          {wishes.map((w, idx) => (
            <div key={idx} className="bg-white border border-[#e8e4df] rounded p-3 space-y-1.5 shadow-xs font-sans text-[10px]">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#5a4a3a]">{w.name}</span>
                <span className={`px-1.5 py-0.2 rounded-[4px] text-[8px] font-bold uppercase ${
                  w.status === "attending" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                }`}>
                  {w.status === "attending" ? "Attending" : "Absent"}
                </span>
              </div>
              <p className="text-[#8c7a6b] italic font-serif text-[11px] leading-normal">"{w.message}"</p>
              <div className="text-[8px] text-[#a39081] font-mono">{w.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Gift Box button */}
      <div className="pt-2 border-t border-[#e8e4df] flex justify-end">
        <button onClick={() => setShowGift(true)} className="bg-[#c5a059] hover:bg-[#b45309] text-white font-sans font-semibold py-1.5 px-4 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer border border-[#c5a059]">
          🎁 Digital Gift Box
        </button>
      </div>

      {/* Gift Box Modal Overlay */}
      {showGift && (
        <div className="fixed inset-0 bg-[#5a4a3a]/80 backdrop-blur-sm flex items-center justify-center p-4 z-40">
          <div className="bg-white border border-[#d4af37]/40 rounded-xl p-5 text-center space-y-3 max-w-[240px] shadow-2xl font-sans">
            <h5 className="font-bold text-[#8c7a6b] text-[10px] uppercase tracking-wider">Digital Gift Envelope</h5>
            <div className="w-28 h-28 bg-[#fafaf9] rounded-lg mx-auto flex items-center justify-center border border-[#e8e4df]">
              <div className="w-24 h-24 bg-[repeating-linear-gradient(45deg,#8c7a6b,#8c7a6b_6px,#fafaf9_6px,#fafaf9_12px)] opacity-90" />
            </div>
            <div className="space-y-1 bg-[#f5f3f0] p-2.5 rounded border border-[#e8e4df] text-left text-[9px] text-[#8c7a6b]">
              <div>Bank: <span className="font-bold text-[#5a4a3a]">Bank BCA</span></div>
              <div>Account: <span className="font-mono font-bold text-[#5a4a3a]">7012891901</span></div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleCopy} className="flex-grow bg-[#c5a059] hover:bg-[#b45309] text-white font-bold py-1.5 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer">
                {isCopied ? "Copied ✓" : "Copy Account"}
              </button>
              <button onClick={() => setShowGift(false)} className="flex-grow bg-[#f5f3f0] border border-[#e8e4df] text-[#8c7a6b] font-bold py-1.5 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
