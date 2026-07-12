// src/features/about/viewmodel/useAboutViewModel.ts
"use client";

import { BIOGRAPHY, PHILOSOPHY_ITEMS, WORKING_APPROACH } from "../model/about.model";

export function useAboutViewModel() {
  return {
    bio: BIOGRAPHY,
    philosophy: PHILOSOPHY_ITEMS,
    approach: WORKING_APPROACH,
  };
}
