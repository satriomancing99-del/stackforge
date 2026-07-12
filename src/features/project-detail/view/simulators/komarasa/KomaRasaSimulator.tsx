// src/features/project-detail/view/simulators/komarasa/KomaRasaSimulator.tsx
"use client";

import React, { useState } from "react";
import KomaRasaLogin from "./KomaRasaLogin";
import KomaRasaPOS, { CartItem } from "./KomaRasaPOS";
import KomaRasaReceipt from "./KomaRasaReceipt";

export default function KomaRasaSimulator() {
  const [screen, setScreen] = useState<"LOGIN" | "POS" | "RECEIPT" | "ADMIN">("LOGIN");
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleLoginSuccess = (role: "CASHIER" | "ADMIN") => {
    if (role === "ADMIN") {
      setScreen("ADMIN");
    } else {
      setScreen("POS");
    }
  };

  const handleCheckout = (checkoutCart: CartItem[]) => {
    setCart(checkoutCart);
    setScreen("RECEIPT");
  };

  const handleReset = () => {
    setCart([]);
    setScreen("LOGIN");
  };

  return (
    <div className="w-[390px] h-[844px] rounded-[52px] border-[12px] border-[#3c2a21] bg-[#1c120c] overflow-hidden relative shadow-2xl flex flex-col select-none shrink-0 border-solid">
      {/* Android Speaker and Camera notch */}
      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#3c2a21] rounded-full z-30 flex justify-center items-center">
        <span className="w-12 h-1 bg-[#1c120c] rounded-full" />
      </div>

      {/* Screen container */}
      <div className="flex-grow pt-10 flex flex-col justify-between overflow-y-auto">
        {screen === "LOGIN" && <KomaRasaLogin onLoginSuccess={handleLoginSuccess} />}
        {screen === "POS" && <KomaRasaPOS onCheckout={handleCheckout} onLogout={handleReset} />}
        {screen === "RECEIPT" && <KomaRasaReceipt cart={cart} onReset={handleReset} />}
        {screen === "ADMIN" && <KomaRasaReceipt cart={[]} onReset={handleReset} adminMode={true} />}
      </div>
    </div>
  );
}
