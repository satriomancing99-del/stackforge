// src/features/technology/model/technology.model.ts
export interface TechnologyItem {
  name: string;
  category: "Frontend" | "Backend" | "Mobile" | "Tools";
  level: "Advanced" | "Intermediate" | "Expert";
  iconText: string; // The text representation of the icon/logo
}

export const TECHNOLOGY_ITEMS: TechnologyItem[] = [
  // Frontend
  { name: "React 19", category: "Frontend", level: "Expert", iconText: "RE" },
  { name: "Next.js", category: "Frontend", level: "Expert", iconText: "NX" },
  { name: "TypeScript", category: "Frontend", level: "Expert", iconText: "TS" },
  { name: "Tailwind CSS", category: "Frontend", level: "Advanced", iconText: "TW" },
  { name: "Framer Motion", category: "Frontend", level: "Advanced", iconText: "FM" },
  
  // Backend
  { name: "Spring Boot", category: "Backend", level: "Expert", iconText: "SB" },
  { name: "Java 17", category: "Backend", level: "Expert", iconText: "JV" },
  { name: "PostgreSQL", category: "Backend", level: "Advanced", iconText: "PG" },
  { name: "Cloudflare Workers", category: "Backend", level: "Advanced", iconText: "CF" },
  
  // Mobile
  { name: "Kotlin", category: "Mobile", level: "Expert", iconText: "KT" },
  { name: "Jetpack Compose", category: "Mobile", level: "Expert", iconText: "JC" },
  { name: "Room DB", category: "Mobile", level: "Advanced", iconText: "RM" },
  
  // Tools
  { name: "Docker", category: "Tools", level: "Advanced", iconText: "DK" },
  { name: "Git", category: "Tools", level: "Expert", iconText: "GT" },
  { name: "MinIO S3", category: "Tools", level: "Intermediate", iconText: "MI" },
];
