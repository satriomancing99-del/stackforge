// src/features/hero/view/HeroView.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { useHeroViewModel } from "../viewmodel/useHeroViewModel";
import Container from "@/shared/components/Container";
import Button from "@/shared/components/Button";
import AnimatedWrapper from "@/shared/components/AnimatedWrapper";
import dynamic from "next/dynamic";

const TerminalView = dynamic(() => import("./TerminalView"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full max-w-2xl bg-slate-900/20 border border-white/5 rounded-xl animate-pulse mx-auto" />
  ),
});

export default function HeroView() {
  const { content, mousePosition, handleMouseEnter, handleMouseLeave } =
    useHeroViewModel();

  // Background radial glow parallax calculations
  const glowX = mousePosition.x * 50; // shift up to 50px
  const glowY = mousePosition.y * 50;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fafaf7]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Interactive Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(28,25,23,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(28,25,23,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] z-0" />

      {/* Futuristic Glowing Radial Gradients (Reactive to mouse) */}
      <motion.div
        animate={{ x: glowX, y: glowY }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.8 }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none z-0"
      />
      <motion.div
        animate={{ x: -glowX, y: -glowY }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.8 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0"
      />

      <Container className="relative z-10 py-32 flex flex-col items-center text-center">
        {/* Animated Brand Badge */}
        <AnimatedWrapper animation="fade" delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-700 text-xs font-mono tracking-wider uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-650 animate-pulse" />
            Active Studio Development
          </div>
        </AnimatedWrapper>

        {/* Animated Title */}
        <AnimatedWrapper animation="slide-up" delay={0.2} duration={0.6}>
          <h1 className="text-6xl sm:text-8xl font-heading font-bold tracking-tighter text-stone-900">
            {content.title}
          </h1>
        </AnimatedWrapper>

        {/* Animated Tagline */}
        <AnimatedWrapper animation="slide-up" delay={0.3} duration={0.6}>
          <p className="mt-4 text-xl sm:text-3xl font-heading font-semibold bg-gradient-to-r from-cyan-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent tracking-tight">
            {content.tagline}
          </p>
        </AnimatedWrapper>

        {/* Animated Description */}
        <AnimatedWrapper animation="slide-up" delay={0.4} duration={0.6}>
          <p className="mt-6 text-base sm:text-lg text-stone-600 max-w-2xl mx-auto font-sans leading-relaxed">
            {content.description}
          </p>
        </AnimatedWrapper>

        {/* Terminal Simulation */}
        <AnimatedWrapper animation="scale" delay={0.45} duration={0.6} className="mt-10 w-full z-10">
          <TerminalView />
        </AnimatedWrapper>

        {/* Animated Action Buttons */}
        <AnimatedWrapper animation="scale" delay={0.55} duration={0.5} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md">
          <a href={content.primaryCtaHash} className="w-full sm:w-auto">
            <Button variant="primary" className="w-full sm:w-auto min-w-[160px] !bg-cyan-600 hover:!bg-cyan-750 text-white border-none shadow-md">
              {content.primaryCtaLabel}
            </Button>
          </a>
          <a href={content.secondaryCtaHash} className="w-full sm:w-auto">
            <Button variant="secondary" className="w-full sm:w-auto min-w-[160px] !border-stone-300 hover:!border-stone-500 !text-stone-850">
              {content.secondaryCtaLabel}
            </Button>
          </a>
        </AnimatedWrapper>
      </Container>
    </section>
  );
}
