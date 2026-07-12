// src/features/project-detail/model/projectDetail.model.ts
export interface CaseStudyDetail {
  id: string;
  problem: string;
  solution: string;
  architecture: string;
  technologyDescription: string;
  result: string;
}

export const CASE_STUDIES_DATA: Record<string, CaseStudyDetail> = {
  komarasa: {
    id: "komarasa",
    problem: "Small coffee shops suffer from unstable internet, causing cloud-based POS systems to fail during peak checkout hours. Standard tablet solutions are slow to render large inventory lists, resulting in client queues.",
    solution: "Developed an offline-first POS Android app. All read-write operations persist locally instantly, synchronizing with the cloud server only when a stable connection is detected, guaranteeing zero checkout downtime.",
    architecture: "Strict Clean Architecture. Decouples UI (Jetpack Compose) from core Domain logic and SQLite/Room DB adapter gateways, enforcing unidirectional data flow via Kotlin Flows.",
    technologyDescription: "Jetpack Compose provides a GPU-accelerated responsive UI, while SQLite Room maintains relational integrity, and Kotlin Flow processes state changes asynchronously.",
    result: "Achieved 100% offline transaction processing uptime. Checkout transaction speeds improved by 40% due to local state resolution, eliminating queue delays.",
  },
  nikahyuk: {
    id: "nikahyuk",
    problem: "Traditional wedding invitations are expensive, slow to distribute, and fail to track RSVPs. Traditional SaaS invites suffer from cold start latency and database bottlenecks when traffic spikes.",
    solution: "Built a serverless, edge-deployed digital invitation SaaS platform. Leveraged Cloudflare Workers for instant rendering and D1 for decentralized low-latency RSVPs.",
    architecture: "Feature-based modern frontend structure. Combines lightweight React 19 Client components with Cloudflare edge KV caching and SQLite storage microservices.",
    technologyDescription: "React 19 speeds up client rendering, Cloudflare Workers serve static assets globally in <50ms, and Zustand stores UI preferences client-side.",
    result: "Reduces invitation load times to under 60ms globally. Successfully managed 10,000+ guest invitations across active events without database lockups or latency degradation.",
  },
  "quick-notes": {
    id: "quick-notes",
    problem: "Browser users need a quick note-taking editor but are concerned about privacy. Most extensions sync notes to external servers, creating data leak risks and introducing latency.",
    solution: "Designed a 100% private Manifest V3 extension. All notes reside solely in local Chrome storage, with zero network connections or telemetry calls made to external systems.",
    architecture: "Modular chrome sandbox architecture. Separates background service workers from the popup editor views and background context menu listener adapters.",
    technologyDescription: "Chrome Extension Storage API secures records locally, HTML5 templates parse text stats dynamically, and custom CSS provides a sleek futuristic visual panel.",
    result: "Maintains absolute data privacy. Users write and clip notes instantly with zero latency, and backup restores complete instantly through local JSON file parser scripts.",
  },
  "skripsi-portal": {
    id: "skripsi-portal",
    problem: "Graduating students upload files with incorrect formats or malicious payloads (e.g., pdf file spoofing). Validation is manual, leading to delays and potential system vulnerabilities.",
    solution: "Implemented an enterprise-grade Thesis Portal. Automates validation by checking byte-level magic numbers of uploads, and isolates workflows across student, validator, and supervisor roles.",
    architecture: "Strict Clean Architecture verified at compilation time using ArchUnit. Employs modular Spring layers, securing file storage via private MinIO buckets.",
    technologyDescription: "Spring Boot handles security filters, Vaadin implements dynamic server-rendered forms, and Flyway runs incremental database migrations.",
    result: "Reduced average validation times from 5 days to 2 hours. Blocked 100% of malicious extension spoofing attempts during penetration testing audits.",
  },
};
