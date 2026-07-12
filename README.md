# StackForge — Digital Product Studio & Portfolio

Welcome to **StackForge**, a highly interactive software engineering portfolio designed as a colorful modern digital product studio. Instead of displaying static images or dry lists, StackForge allows visitors to read structured engineering case studies and experience live, sandboxed product simulators directly in their browser.

---

## 🚀 Key Features

* **Interactive Sandbox Environment**: Live simulation simulators for multiple platform types (mobile apps, web apps, browser extensions, and enterprise dashboards).
* **Editorial Case Studies**: 7-part engineering walkthroughs detailing User Problems, Technical Solutions, Architecture Diagrams, MVP Capabilities, and Engineering Decisions.
* **Warm Canvas Styling**: A light-themed visual layout (`#fafaf7` background) utilizing Outfit for headings and Inter for body text.
* **Decoupled Simulation Engine**: 100% private, local-state product walkthroughs without database or external telemetry requirements.

---

## 🛠️ Tech Stack & Tooling

* **Framework**: Next.js (App Router with dynamic routing)
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **Animation**: Framer Motion (utilized for hero layout prompts, card transitions, and simulator components)

---

## 📐 Architecture & Coding Standards

This project is built following strict **SOLID Principles**, **Clean Architecture**, and the **MVVM (Model-View-ViewModel)** design pattern.

```
src/
├── app/                      # Page routing & entry shells
│   └── projects/             # Dynamic case study and simulator routes
├── features/                 # Modular, feature-isolated workspaces
│   ├── projects/             # Project showcase listing & cards
│   ├── project-detail/       # Simulators (KomaRasa, NikahYuk, QuickNotes, Portal)
│   ├── technology/           # Tech stack relational layouts
│   └── about/                # Editorial working approach steps
└── shared/                   # Shared UI primitives, utilities, & global types
```

---

## ⚙️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### 3. Build for Production
```bash
npm run build
```
