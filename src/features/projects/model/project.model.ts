// src/features/projects/model/project.model.ts
export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Mobile" | "Web" | "Browser Extension" | "Enterprise";
  technology: string[];
  features: string[];
  image: string;
  github?: string;
  demo?: string;
  caseStudy: string; // The URL slug or reference to the markdown/JSON details
  demoType: "website" | "device-simulator" | "extension-simulator" | "dashboard-simulator";
  demoUrl?: string;
  screens?: string[];
}
