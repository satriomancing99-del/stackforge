// src/features/navigation/view/FooterView.tsx
import React from "react";
import Container from "@/shared/components/Container";
import { FOOTER_LINKS } from "../model/navigation.model";

export default function FooterView() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#fafaf7] border-t border-stone-200 py-12 relative z-10">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-stone-500">
        {/* Brand name & copy */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-stone-900 font-medium">
            Stack<span className="text-cyan-600">Forge</span>
          </p>
          <p>© {currentYear} StackForge. Digital Products Crafted with Code.</p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 hover:text-cyan-600 transition-colors font-medium cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
