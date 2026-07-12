// src/features/project-detail/view/simulators/komarasa/KomaRasaPOS.tsx
"use client";

import React, { useState } from "react";

export interface CartItem {
  name: string;
  price: number;
  qty: number;
  note: string;
}

interface KomaRasaPOSProps {
  onCheckout: (cart: CartItem[]) => void;
  onLogout: () => void;
}

export default function KomaRasaPOS({ onCheckout, onLogout }: KomaRasaPOSProps) {
  const [activeCategory, setActiveCategory] = useState("COFFEE");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [editingItemIdx, setEditingItemIdx] = useState<number | null>(null);
  const [tempNote, setTempNote] = useState("");

  const menu = {
    COFFEE: [
      { name: "Espresso", price: 20000 },
      { name: "Cafe Latte", price: 25000 },
      { name: "Cappuccino", price: 28000 },
    ],
    PASTRY: [
      { name: "Butter Croissant", price: 22000 },
      { name: "Choco Danish", price: 24000 },
    ],
  };

  const addToCart = (item: { name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) => (i.name === item.name ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1, note: "" }];
    });
  };

  const updateQty = (idx: number, delta: number) => {
    setCart((prev) => {
      const updated = prev.map((item, i) =>
        i === idx ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      );
      return updated.filter((item) => item.qty > 0);
    });
  };

  const removeItem = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const openNoteEditor = (idx: number) => {
    setEditingItemIdx(idx);
    setTempNote(cart[idx].note);
  };

  const saveNote = () => {
    if (editingItemIdx === null) return;
    setCart((prev) =>
      prev.map((item, i) => (i === editingItemIdx ? { ...item, note: tempNote } : item))
    );
    setEditingItemIdx(null);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  return (
    <div className="flex flex-col h-full bg-[#1c120c] text-[#f5ebe0] font-sans relative">
      {/* Category Tabs & Header */}
      <div className="p-3 bg-[#2d1b10] border-b border-[#3d2616] flex justify-between items-center shrink-0">
        <div className="flex gap-2">
          {["COFFEE", "PASTRY"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded-md text-[9px] font-bold tracking-wider transition-colors cursor-pointer ${
                activeCategory === cat ? "bg-[#d97706] text-[#1c120c]" : "bg-[#1c120c] border border-[#3d2616] text-[#8d7b70]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button onClick={onLogout} className="text-[9px] font-mono text-red-400 font-bold hover:text-red-300 cursor-pointer">
          LOGOUT
        </button>
      </div>

      {/* Main Grid View */}
      <div className="flex-grow p-3 overflow-y-auto space-y-4">
        {/* Catalog grid */}
        <div>
          <div className="grid grid-cols-2 gap-2">
            {menu[activeCategory as keyof typeof menu].map((item) => (
              <button
                key={item.name}
                onClick={() => addToCart(item)}
                className="p-2 bg-[#2d1b10] border border-[#3d2616] hover:border-[#d97706]/40 rounded-lg text-left transition-colors cursor-pointer"
              >
                <div className="font-semibold text-xs">{item.name}</div>
                <div className="text-[9px] text-[#d97706] mt-0.5 font-bold">
                  Rp {(item.price / 1000).toFixed(0)}k
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Cart List */}
        <div>
          <h5 className="font-semibold text-[#8d7b70] text-[9px] uppercase tracking-wider mb-2">Cart Items</h5>
          {cart.length === 0 ? (
            <div className="text-[#8d7b70] italic text-center py-6 text-[10px]">No items in cart.</div>
          ) : (
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="bg-[#2d1b10] border border-[#3d2616] rounded-lg p-2 flex flex-col gap-1.5">
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <div className="font-semibold text-[11px]">{item.name}</div>
                      {item.note && <div className="text-[9px] text-amber-500 font-mono">Note: {item.note}</div>}
                    </div>
                    <span className="font-bold text-[10px]">Rp {(item.price * item.qty).toLocaleString("id-ID")}</span>
                  </div>

                  <div className="flex justify-between items-center mt-1 pt-1 border-t border-[#3d2616]/50">
                    <button onClick={() => openNoteEditor(idx)} className="text-[9px] text-[#d97706] font-semibold hover:underline cursor-pointer">
                      ✏️ Add Note
                    </button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(idx, -1)} className="w-5 h-5 bg-[#1c120c] border border-[#3d2616] rounded flex items-center justify-center font-bold text-xs hover:border-[#d97706]/40 cursor-pointer">-</button>
                      <span className="text-[10px] font-bold">{item.qty}</span>
                      <button onClick={() => updateQty(idx, 1)} className="w-5 h-5 bg-[#1c120c] border border-[#3d2616] rounded flex items-center justify-center font-bold text-xs hover:border-[#d97706]/40 cursor-pointer">+</button>
                      <button onClick={() => removeItem(idx)} className="text-red-400 hover:text-red-300 text-[10px] ml-1 cursor-pointer">✕</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cart Totals & Checkout Button */}
      <div className="p-3 bg-[#2d1b10] border-t border-[#3d2616] space-y-2 shrink-0">
        <div className="space-y-1 text-[10px] text-[#8d7b70]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rp {subtotal.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (10%)</span>
            <span>Rp {tax.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between font-bold text-[#f5ebe0] border-t border-dashed border-[#3d2616] pt-1.5 text-[11px]">
            <span>Total</span>
            <span className="text-[#d97706]">Rp {total.toLocaleString("id-ID")}</span>
          </div>
        </div>

        <button
          disabled={cart.length === 0}
          onClick={() => onCheckout(cart)}
          className="w-full bg-[#d97706] hover:bg-[#b45309] disabled:bg-[#3d2616] disabled:text-[#8d7b70] text-[#1c120c] font-bold py-2 rounded-lg text-xs transition-colors cursor-pointer"
        >
          Checkout order
        </button>
      </div>

      {/* Inline Note Editor Modal Overlay */}
      {editingItemIdx !== null && (
        <div className="absolute inset-0 bg-[#1c120c]/90 flex items-center justify-center p-4 z-30">
          <div className="bg-[#2d1b10] border border-[#4a2e1b] rounded-xl p-4 w-full max-w-[220px] space-y-3">
            <h5 className="font-semibold text-xs text-[#f5ebe0]">Add Instruction Note</h5>
            <input
              type="text"
              value={tempNote}
              onChange={(e) => setTempNote(e.target.value)}
              placeholder="e.g. less ice, extra shot"
              className="w-full bg-[#1c120c] border border-[#3d2616] rounded p-1.5 text-xs text-[#f5ebe0] focus:outline-none"
            />
            <div className="flex gap-2">
              <button onClick={() => setEditingItemIdx(null)} className="flex-grow py-1 bg-[#3d2616] rounded text-[10px] font-bold cursor-pointer">Cancel</button>
              <button onClick={saveNote} className="flex-grow py-1 bg-[#d97706] text-[#1c120c] rounded text-[10px] font-bold cursor-pointer">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
