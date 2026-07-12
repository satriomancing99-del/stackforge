// src/features/about/model/about.model.ts
export interface Biography {
  name: string;
  role: string;
  intro: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  icon: string; // representational keyword
}

export interface WorkingApproach {
  step: string;
  title: string;
  description: string;
}

export const BIOGRAPHY: Biography = {
  name: "Alif",
  role: "Fullstack Architect",
  intro: "I design and build premium digital products with a focus on strict architecture, robust security, and outstanding user experiences. Leveraging Clean Architecture and modern frameworks, I craft software that scales effortlessly.",
};

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    title: "Clean Design & SOLID Code",
    description: "Code should be self-documenting, testable, and strictly adhere to SOLID and Clean Architecture principles.",
    icon: "code",
  },
  {
    title: "Privacy & Security First",
    description: "Enforcing local sandboxes, secure session cookies, write-only logging, and file byte validations.",
    icon: "lock",
  },
  {
    title: "High Performance Edge",
    description: "Minimizing bundle sizes and running compute/data as close to the user as possible (e.g., Cloudflare Edge).",
    icon: "zap",
  },
];

export const WORKING_APPROACH: WorkingApproach[] = [
  {
    step: "01",
    title: "Understand",
    description: "Understand users, problems, and product goals.",
  },
  {
    step: "02",
    title: "Design",
    description: "Create architecture, experience, and technical direction.",
  },
  {
    step: "03",
    title: "Build",
    description: "Transform ideas into functional software.",
  },
  {
    step: "04",
    title: "Improve",
    description: "Test, refine, and prepare for real-world usage.",
  },
];
