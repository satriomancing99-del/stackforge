// src/features/project-detail/view/simulators/komarasa/KomaRasaReceipt.tsx
"use client";

import React from "react";
import { CartItem } from "./KomaRasaPOS";

interface KomaRasaReceiptProps {
  cart: CartItem[];
  onReset: () => void;
  adminMode?: boolean;
}

export default function KomaRasaReceipt({ cart, onReset, adminMode = false }: KomaRasaReceiptProps) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  if (adminMode) {
    // Admin Settings and Room DB audit panel
    const auditLogs = [
      { action: "ROOM_BACKUP", desc: "SQLite db exported to /sdcard/backups", time: "10:14 AM" },
      { action: "PRODUCT_CRUD", desc: "Cappuccino base price modified to Rp 28,000", time: "09:30 AM" },
      { action: "SECURITY_AUTH", desc: "Cashier role PIN session authenticated", time: "08:00 AM" },
    ];

    return (
      <div className="flex flex-col h-full justify-between p-4 bg-[#1c120c] font-sans text-xs">
        <div className="space-y-4">
          <div className="border-b border-[#3d2616] pb-2 text-center">
            <h5 className="font-bold text-sm text-[#f5ebe0] uppercase tracking-wider">Admin Settings</h5>
            <span className="text-[9px] text-[#d97706] font-mono">Room DB Management</span>
          </div>

          {/* Audit Logs list */}
          <div className="space-y-3">
            <span className="text-[10px] text-[#8d7b70] uppercase font-bold tracking-wider">Security Audits</span>
            <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {auditLogs.map((log, idx) => (
                <div key={idx} className="bg-[#2d1b10] border border-[#3d2616] rounded p-2 space-y-1">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-[#d97706] font-bold">{log.action}</span>
                    <span className="text-[#8d7b70]">{log.time}</span>
                  </div>
                  <p className="text-[10px] text-[#f5ebe0]/80 leading-normal">{log.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Export simulation */}
          <div className="bg-[#2d1b10] border border-[#3d2616] rounded-xl p-3 space-y-1.5">
            <span className="text-[9px] text-[#8d7b70] uppercase font-bold tracking-wider block">CSV Sync Status</span>
            <div className="flex justify-between items-center text-[10px]">
              <span>Offline queue: 0 logs</span>
              <span className="text-emerald-500 font-bold">● SYNCHRONIZED</span>
            </div>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full bg-[#3d2616] hover:bg-[#4a2e1b] text-[#f5ebe0] font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer border border-[#4a2e1b]"
        >
          Exit Admin Mode
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between h-full p-4 bg-[#1c120c] font-sans">
      <div className="bg-[#fcf8f2] text-slate-800 p-4 rounded-lg shadow-lg font-mono text-[9px] space-y-2 leading-relaxed border border-[#e8dfd5]">
        <div className="text-center font-bold text-[10px] uppercase tracking-wide text-amber-950">
          KOMARASA COFFEE
        </div>
        <div className="text-center border-b border-slate-200 pb-1 text-[8px] text-[#8c7a6b]">
          Jl. Cilandak Raya No. 12
        </div>
        
        {/* Receipt items with custom cashier notes */}
        <div className="space-y-1">
          {cart.map((item, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="flex justify-between">
                <span>{item.qty}x {item.name}</span>
                <span>{(item.price * item.qty).toLocaleString("id-ID")}</span>
              </div>
              {item.note && (
                <div className="text-[8px] text-amber-600 pl-3">
                  * Note: {item.note}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-dashed border-slate-300 pt-1 space-y-1">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{subtotal.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (10%)</span>
            <span>{tax.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between font-bold text-[10px] border-t border-slate-300 pt-1 text-amber-950">
            <span>Total</span>
            <span>{total.toLocaleString("id-ID")}</span>
          </div>
        </div>
        <div className="text-center pt-3 text-[7px] text-slate-400 italic">
          Offline Transaction Log<br />Room database synchronized securely.
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-[#3d2616] hover:bg-[#4a2e1b] text-[#f5ebe0] font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer border border-[#4a2e1b] mt-4"
      >
        New Transaction
      </button>
    </div>
  );
}
