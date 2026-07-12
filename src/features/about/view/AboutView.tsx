// src/features/about/view/AboutView.tsx
"use client";

import React from "react";
import { useAboutViewModel } from "../viewmodel/useAboutViewModel";
import Container from "@/shared/components/Container";
import Card from "@/shared/components/Card";
import AnimatedWrapper from "@/shared/components/AnimatedWrapper";

export default function AboutView() {
  const { bio, philosophy, approach } = useAboutViewModel();

  return (
    <section id="about" className="py-24 bg-[#fafaf7] border-b border-stone-200 relative">
      <Container>
        {/* Section Header */}
        <AnimatedWrapper animation="slide-up" className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-mono text-cyan-600 uppercase tracking-widest">
            About Developer
          </h2>
          <h3 className="mt-2 text-3xl sm:text-5xl font-heading font-bold text-stone-900 tracking-tight">
            Crafting Digital Excellence
          </h3>
          <p className="mt-4 text-stone-600 font-sans leading-relaxed">
            {bio.intro}
          </p>
        </AnimatedWrapper>

        {/* Development Philosophy */}
        <div className="mb-24">
          <AnimatedWrapper animation="fade" className="mb-10">
            <h4 className="text-lg font-heading font-semibold text-stone-900 border-l-3 border-stone-800 pl-3">
              Development Philosophy
            </h4>
          </AnimatedWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophy.map((item, index) => (
              <AnimatedWrapper
                key={item.title}
                animation="slide-up"
                delay={index * 0.1}
              >
                <Card className="h-full border border-stone-200 bg-white/60 p-6 shadow-sm">
                  {/* Decorative Icon Glow */}
                  <div className="w-10 h-10 rounded-lg bg-cyan-50/10 border border-cyan-200 flex items-center justify-center text-cyan-700 font-mono mb-6">
                    {item.icon === "code" && "</>"}
                    {item.icon === "lock" && "🔒"}
                    {item.icon === "zap" && "⚡"}
                  </div>
                  <h5 className="text-lg font-heading font-bold text-stone-900">
                    {item.title}
                  </h5>
                  <p className="mt-3 text-sm text-stone-600 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </Card>
              </AnimatedWrapper>
            ))}
          </div>
        </div>

        {/* Working Approach - Editorial Vertical Layout, No Animation */}
        <div className="border-t border-stone-200 pt-16">
          <div className="mb-12">
            <h4 className="text-lg font-heading font-semibold text-stone-900 border-l-3 border-stone-850 pl-3">
              Working Approach
            </h4>
          </div>

          <div className="max-w-2xl mx-auto flex flex-col gap-8">
            {approach.map((step) => {
              // Accent color styles mapping per step
              let styles = {
                text: "text-stone-900",
                badge: "bg-stone-100 border-stone-200 text-stone-700",
                line: "border-stone-200",
              };
              if (step.step === "01") {
                styles = {
                  text: "text-[#8c7a6b]",
                  badge: "bg-[#fafaf9] border-[#8c7a6b]/30 text-[#8c7a6b]",
                  line: "border-[#8c7a6b]/20",
                };
              } else if (step.step === "02") {
                styles = {
                  text: "text-[#c5a059]",
                  badge: "bg-[#fdfbf7] border-[#c5a059]/30 text-[#c5a059]",
                  line: "border-[#c5a059]/20",
                };
              } else if (step.step === "03") {
                styles = {
                  text: "text-purple-700",
                  badge: "bg-purple-50 border-purple-200 text-purple-700",
                  line: "border-purple-200",
                };
              } else if (step.step === "04") {
                styles = {
                  text: "text-emerald-700",
                  badge: "bg-emerald-50 border-emerald-250 text-emerald-700",
                  line: "border-emerald-250",
                };
              }

              return (
                <div key={step.step} className={`flex items-start gap-6 border-l-2 pl-6 py-2 ${styles.line}`}>
                  <div className={`text-xs font-mono font-bold px-2.5 py-1 border rounded-lg shrink-0 ${styles.badge}`}>
                    {step.step}
                  </div>
                  <div className="space-y-1">
                    <h5 className={`text-base font-heading font-bold ${styles.text}`}>
                      {step.title}
                    </h5>
                    <p className="text-sm text-stone-600 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
