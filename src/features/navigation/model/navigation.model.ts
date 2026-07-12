// src/features/navigation/model/navigation.model.ts
export interface NavLink {
  label: string;
  hash: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", hash: "#home" },
  { label: "About", hash: "#about" },
  { label: "Projects", hash: "#projects" },
  { label: "Tech Stack", hash: "#tech-stack" },
  { label: "Contact", hash: "#contact" },
];

export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_LINKS: FooterLink[] = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Resume", href: "/resume.pdf" },
];
