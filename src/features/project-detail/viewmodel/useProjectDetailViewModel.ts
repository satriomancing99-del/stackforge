// src/features/project-detail/viewmodel/useProjectDetailViewModel.ts
"use client";

import { useMemo } from "react";
import { PROJECTS_DATA } from "@/shared/data/projects";
import { CASE_STUDIES_DATA } from "../model/projectDetail.model";

export function useProjectDetailViewModel(
  projectId: string | null,
  onClose: () => void
) {
  const project = useMemo(() => {
    if (!projectId) return null;
    return PROJECTS_DATA.find((p) => p.id === projectId) || null;
  }, [projectId]);

  const caseStudy = useMemo(() => {
    if (!projectId) return null;
    return CASE_STUDIES_DATA[projectId] || null;
  }, [projectId]);

  return {
    project,
    caseStudy,
    isOpen: !!projectId,
    close: onClose,
  };
}
