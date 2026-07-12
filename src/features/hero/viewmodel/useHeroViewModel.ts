// src/features/hero/viewmodel/useHeroViewModel.ts
"use client";

import { useState, useEffect } from "react";
import { HERO_CONTENT } from "../model/hero.model";

export function useHeroViewModel() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse move handler for interactive background parallax
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!isHovered) return;
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized positions between -0.5 and 0.5
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovered]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  return {
    content: HERO_CONTENT,
    mousePosition,
    handleMouseEnter,
    handleMouseLeave,
  };
}
