// src/features/navigation/viewmodel/useNavigationViewModel.ts
"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "../model/navigation.model";

export function useNavigationViewModel() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Track scroll position to adjust navbar styles
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track scroll active section intersection
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.hash.substring(1));
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return {
    isMenuOpen,
    activeSection,
    isScrolled,
    navLinks: NAV_LINKS,
    toggleMenu,
    closeMenu,
  };
}
