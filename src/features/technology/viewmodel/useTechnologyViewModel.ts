// src/features/technology/viewmodel/useTechnologyViewModel.ts
"use client";

import { useState, useMemo } from "react";
import { TECHNOLOGY_ITEMS } from "../model/technology.model";

export function useTechnologyViewModel() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    return ["All", "Frontend", "Backend", "Mobile", "Tools"];
  }, []);

  const filteredTechnologies = useMemo(() => {
    if (selectedCategory === "All") {
      return TECHNOLOGY_ITEMS;
    }
    return TECHNOLOGY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
  };

  return {
    technologies: filteredTechnologies,
    categories,
    selectedCategory,
    selectCategory,
  };
}
