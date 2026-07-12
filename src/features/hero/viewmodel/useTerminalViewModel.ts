// src/features/hero/viewmodel/useTerminalViewModel.ts
"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { TerminalLine, TERMINAL_WELCOME } from "../model/terminal.model";

export function useTerminalViewModel() {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [inputVal, setInputVal] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when history changes
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Simulated Mechanical system boot checklist
  useEffect(() => {
    const bootSequence = [
      { text: "⏳ STACKFORGE SYSTEM BOOT LOADER v2.1", type: "system" as const },
      { text: "⚙️  Mapping Room SQLite repository cache ports...", type: "system" as const },
      { text: "🌐 Routing distributed Cloudflare D1 gateway tunnels...", type: "system" as const },
      { text: "🔋 PIPELINES INITIALIZED. Edge systems online.", type: "system" as const },
      { text: "Welcome to StackForge workspace console. Type 'help' for options.", type: "output" as const },
    ];

    setHistory([]);
    bootSequence.forEach((line, index) => {
      setTimeout(() => {
        setHistory((prev) => [...prev, line]);
      }, (index + 1) * 300);
    });
  }, []);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { text: `visitor@stackforge > ${cmd}`, type: "input" as const }];

    if (trimmed === "") {
      setHistory(newHistory);
      return;
    }

    let output: TerminalLine[] = [];

    switch (trimmed) {
      case "help":
        output = [
          { text: "Available commands:", type: "system" },
          { text: "  about    — Display engineer biography", type: "output" },
          { text: "  projects — List featured case studies", type: "output" },
          { text: "  tech     — Show technology stack outline", type: "output" },
          { text: "  clear    — Clear the terminal console", type: "output" },
        ];
        break;
      case "about":
        output = [
          { text: "Engineer: Alif", type: "system" },
          { text: "Role: Fullstack Architect", type: "output" },
          { text: "Philosophy: Clean designs, SOLID principles, high-performance edge layers.", type: "output" },
        ];
        break;
      case "projects":
        output = [
          { text: "Featured Projects:", type: "system" },
          { text: "  - KomaRasa POS   — Offline POS Mobile App", type: "output" },
          { text: "  - NikahYuk!      — Edge Wedding Invitation SaaS", type: "output" },
          { text: "  - Quick Notes    — Privacy local Browser Extension", type: "output" },
          { text: "  - Thesis Portal  — Spring Boot Enterprise Submission System", type: "output" },
        ];
        break;
      case "tech":
        output = [
          { text: "Core Stack Capabilities:", type: "system" },
          { text: "  - Frontend: React 19, Next.js, TypeScript, Framer Motion", type: "output" },
          { text: "  - Backend: Java, Kotlin, Spring Boot, CF Workers, Node", type: "output" },
          { text: "  - Storage: PostgreSQL, SQLite, MinIO S3, Room", type: "output" },
        ];
        break;
      case "clear":
        setHistory([]);
        setInputVal("");
        return;
      default:
        output = [
          { text: `Command not found: '${trimmed}'. Type 'help' for instructions.`, type: "error" as const },
        ];
        break;
    }

    setHistory([...newHistory, ...output]);
    setInputVal("");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  return {
    history,
    inputVal,
    setInputVal,
    terminalEndRef,
    handleFormSubmit,
  };
}
