// src/features/contact/view/ContactView.tsx
"use client";

import React from "react";
import { useContactViewModel } from "../viewmodel/useContactViewModel";
import Container from "@/shared/components/Container";
import Card from "@/shared/components/Card";
import Button from "@/shared/components/Button";
import AnimatedWrapper from "@/shared/components/AnimatedWrapper";

export default function ContactView() {
  const {
    formData,
    formState,
    errors,
    contactInfo,
    handleInputChange,
    handleSubmit,
    resetFormState,
  } = useContactViewModel();

  return (
    <section id="contact" className="py-24 bg-[#fafaf7] relative">
      {/* Background glow accent */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        {/* Section Header */}
        <AnimatedWrapper animation="slide-up" className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-cyan-600 uppercase tracking-widest">
            Contact
          </h2>
          <h3 className="mt-2 text-3xl sm:text-5xl font-heading font-bold text-stone-900 tracking-tight">
            Let's Craft Together
          </h3>
          <p className="mt-4 text-stone-600 font-sans leading-relaxed">
            Have a project in mind or want to explore architectural design options? Reach out and let's construct something extraordinary.
          </p>
        </AnimatedWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatedWrapper animation="slide-left" delay={0.1}>
              <Card className="bg-white/60 border-stone-200 shadow-sm p-6">
                <h4 className="text-sm font-mono text-cyan-700 uppercase tracking-wider mb-2">
                  Direct Line
                </h4>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-lg font-heading font-semibold text-stone-900 hover:text-cyan-600 transition-colors"
                >
                  {contactInfo.email}
                </a>
              </Card>
            </AnimatedWrapper>

            <AnimatedWrapper animation="slide-left" delay={0.2}>
              <Card className="bg-white/60 border-stone-200 shadow-sm p-6 flex flex-col gap-4">
                <h4 className="text-sm font-mono text-indigo-700 uppercase tracking-wider">
                  Social Channels
                </h4>
                <div className="flex flex-col gap-3">
                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-sans"
                  >
                    GitHub — github.com/satriomancing99-del
                  </a>
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-sans"
                  >
                    LinkedIn — linkedin.com/in/dbagusalifr
                  </a>
                </div>
              </Card>
            </AnimatedWrapper>
          </div>

          {/* Interactive Form Panel */}
          <div className="lg:col-span-7">
            <AnimatedWrapper animation="scale" delay={0.15}>
              <Card className="bg-white/60 border-stone-200 shadow-sm p-8 relative overflow-hidden">
                {formState === "success" ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-12 h-12 bg-cyan-50 border border-cyan-200 text-cyan-700 rounded-full flex items-center justify-center mx-auto text-xl font-mono">
                      ✓
                    </div>
                    <h4 className="text-lg font-heading font-bold text-stone-900">
                      Message Dispatched
                    </h4>
                    <p className="text-sm text-stone-650 max-w-sm mx-auto">
                      Thank you! Your inquiry was successfully queued. I will review and reply within 24 hours.
                    </p>
                    <Button variant="secondary" onClick={resetFormState} className="mt-4 !border-stone-300 hover:!border-stone-400 !text-stone-850">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {formState === "error" && (
                      <p className="text-xs text-red-650 font-mono bg-red-50 border border-red-200 p-3 rounded-lg leading-relaxed">
                        Failed to submit message. Please ensure your environment has a valid Web3Forms Access Key configured.
                      </p>
                    )}
                    {/* Name Field */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-stone-500 uppercase">
                        Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className={`w-full bg-stone-50 border rounded-lg px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors font-sans ${
                          errors.name ? "border-red-500" : "border-stone-200 focus:border-cyan-500/50"
                        }`}
                        placeholder="Your name"
                        disabled={formState === "loading"}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 font-mono mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-stone-500 uppercase">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className={`w-full bg-stone-50 border rounded-lg px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors font-sans ${
                          errors.email ? "border-red-500" : "border-stone-200 focus:border-cyan-500/50"
                        }`}
                        placeholder="you@example.com"
                        disabled={formState === "loading"}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 font-mono mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-stone-500 uppercase">
                        Message
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        rows={4}
                        className={`w-full bg-stone-50 border rounded-lg px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors font-sans resize-none ${
                          errors.message ? "border-red-500" : "border-stone-200 focus:border-cyan-500/50"
                        }`}
                        placeholder="Briefly describe your project goals..."
                        disabled={formState === "loading"}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-500 font-mono mt-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full flex items-center justify-center gap-2 !bg-cyan-600 hover:!bg-cyan-750 text-white border-none shadow-md"
                      disabled={formState === "loading"}
                    >
                      {formState === "loading" ? "Dispatching..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </Card>
            </AnimatedWrapper>
          </div>
        </div>
      </Container>
    </section>
  );
}
