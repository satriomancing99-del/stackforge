// src/features/hero/model/terminal.model.ts
export interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "system";
}

export const TERMINAL_WELCOME = [
  "StackForge Terminal [Version 1.0.0]",
  "Type 'help' to see available portfolio commands.",
  "",
];
