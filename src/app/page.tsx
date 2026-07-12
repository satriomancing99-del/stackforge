// src/app/page.tsx
"use client";

import React from "react";
import NavbarView from "@/features/navigation/view/NavbarView";
import FooterView from "@/features/navigation/view/FooterView";
import HeroView from "@/features/hero/view/HeroView";
import AboutView from "@/features/about/view/AboutView";
import ProjectListView from "@/features/projects/view/ProjectListView";
import TechnologyView from "@/features/technology/view/TechnologyView";
import ContactView from "@/features/contact/view/ContactView";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Navigation */}
      <NavbarView />

      {/* Main Page Layout Wrapper */}
      <main className="flex-grow">
        {/* Section 1: Hero */}
        <HeroView />

        {/* Section 2: About */}
        <AboutView />

        {/* Section 3: Projects */}
        <ProjectListView />

        {/* Section 4: Technology Stack */}
        <TechnologyView />

        {/* Section 5: Contact (Dynamic) */}
        <ContactView />
      </main>

      {/* Footer Navigation */}
      <FooterView />
    </div>
  );
}
