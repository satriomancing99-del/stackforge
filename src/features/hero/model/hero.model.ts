// src/features/hero/model/hero.model.ts
export interface HeroContent {
  title: string;
  tagline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHash: string;
  secondaryCtaLabel: string;
  secondaryCtaHash: string;
}

export const HERO_CONTENT: HeroContent = {
  title: "STACKFORGE",
  tagline: "Digital Products Crafted with Code",
  description: "A premium interactive developer portfolio showcasing robust clean architecture, offline-first systems, edge serverless APIs, and private browser extensions.",
  primaryCtaLabel: "Explore Projects",
  primaryCtaHash: "#projects",
  secondaryCtaLabel: "Get in Touch",
  secondaryCtaHash: "#contact",
};
