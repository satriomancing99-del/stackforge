// src/features/navigation/view/NavbarView.tsx
"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigationViewModel } from "../viewmodel/useNavigationViewModel";
import Container from "@/shared/components/Container";
import Button from "@/shared/components/Button";

export default function NavbarView() {
  const {
    isMenuOpen,
    activeSection,
    isScrolled,
    navLinks,
    toggleMenu,
    closeMenu,
  } = useNavigationViewModel();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#fafaf7]/70 border-b border-stone-250 backdrop-blur-md shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Brand signature */}
        <a href="#home" className="flex items-center gap-2 cursor-pointer" onClick={closeMenu}>
          <span className="text-xl font-bold font-sans tracking-tight text-stone-900">
            Stack<span className="text-cyan-600">Forge</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.hash}
              href={link.hash}
              className={`relative py-2 text-sm font-medium transition-colors cursor-pointer ${
                activeSection === link.hash ? "text-cyan-600 font-semibold" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              {link.label}
              {activeSection === link.hash && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:block">
          <a href="#contact">
            <Button variant="secondary" className="!py-1.5 !px-4 !border-stone-300 hover:!border-stone-500 !text-stone-800">
              Get in Touch
            </Button>
          </a>
        </div>

        {/* Mobile menu hamburger toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-lg border border-stone-200 hover:border-cyan-500/40 text-stone-750 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          <span
            className={`w-4 h-0.5 bg-current transition-all ${
              isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
            }`}
          />
          <span
            className={`w-4 h-0.5 bg-current transition-all mt-1 ${
              isMenuOpen ? "-rotate-45 -translate-y-0.5" : "translate-y-0.5"
            }`}
          />
        </button>
      </Container>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-[#fafaf7]/95 border-b border-stone-250 backdrop-blur-lg overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.hash}
                  href={link.hash}
                  onClick={closeMenu}
                  className={`py-2 text-base font-medium transition-colors ${
                    activeSection === link.hash ? "text-cyan-600" : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-stone-200">
                <a href="#contact" onClick={closeMenu}>
                  <Button variant="primary" className="w-full">
                    Get in Touch
                  </Button>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
