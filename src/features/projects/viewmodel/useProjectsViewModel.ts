// src/features/projects/viewmodel/useProjectsViewModel.ts
"use client";

import { useState, useMemo } from "react";
import { PROJECTS_DATA } from "@/shared/data/projects";

export function useProjectsViewModel() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const list = PROJECTS_DATA.map((p) => p.category);
    return ["All", ...Array.from(new Set(list))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return PROJECTS_DATA;
    }
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
  };

  return {
    projects: filteredProjects,
    categories,
    selectedCategory,
    selectCategory,
  };
}
