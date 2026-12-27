---
projectSlug: "careercraft"
subtitle: "Modular React + TypeScript + Vite career-growth dashboard built with Radix/shadcn UI components, multi-page views, and Supabase schema preparation — with AI recommendations clearly scoped as future work."
statusNote: "Verified directly from github.com/shaa18/CareerCraft (pushed Jul 2026) and YouTube demo. Current repo implements the modular frontend UI; AI recommendations and live backend sync remain planned."
role: "Author / Builder"
timeframe: "2025 – 2026"
readingScope: "Frontend Architecture, TypeScript, Component Systems, Supabase Prep"
keyTakeaway: "Organizing pages, reusable Radix/shadcn UI primitives, and typed data models cleanly lets a frontend prototype evolve toward real backend sync and AI insights without rewriting views."
decisions:
  - decision: "Modular Radix / shadcn UI component layer"
    rationale: "Provides accessible, consistent primitives (dialogs, tabs, cards, forms, navigation) across Dashboard, RoadmapView, Practice, Clans, Community, and Profile views."
    tradeoff: "Larger component directory under src/components/ui/ compared to minimal bespoke styling."
  - decision: "Keep AI recommendations explicitly planned, not mocked as real"
    rationale: "Honest separation between implemented UI architecture and future OpenAI/LangChain integration."
    tradeoff: "Interactive recommendation flows depend on a future backend service."
workflowSteps:
  - step: "01"
    label: "Typed Frontend"
    detail: "React 18 + TypeScript + Vite application shell with reusable UI primitives."
  - step: "02"
    label: "Multi-Page Views"
    detail: "Dashboard, RoadmapView, Practice, Clans, Community, Profile, Login, Signup."
  - step: "03"
    label: "Supabase Types"
    detail: "@supabase/supabase-js dependency and src/types/supabase.ts schema types prepared."
  - step: "04"
    label: "Planned AI Layer"
    detail: "Future backend sync & LLM-powered career/resume recommendations."
isTemplatePlaceholder: false
---

## 1. Project Overview

**CareerCraft** is a modular React + TypeScript + Vite frontend platform for tracking skills, projects, roadmaps, and practice progress inside one interactive career dashboard, with Supabase client types prepared for future backend synchronization.

## 2. Problem Context

Career progress — projects, skill growth, roadmaps, and interview practice — is typically scattered across static resumes, spreadsheets, and bookmarks, making it difficult to review growth over time in one structured workspace.

## 3. Problem Statement

How can career-readiness views (dashboard, roadmaps, practice, community, and profile) be built on a clean, reusable TypeScript component layer ready to integrate with real backend persistence and future AI recommendations?

## 4. Requirements and Constraints

- Accessible, responsive multi-page UI built on composable React + Radix/shadcn primitives.
- Clear separation between current frontend implementation and planned AI features.
- Open-source under the MIT License (`LICENSE`).

## 5. Understanding the System

Inspected repository structure (`github.com/shaa18/CareerCraft`):

- `src/pages/` — `Dashboard.tsx`, `RoadmapView.tsx`, `Practice.tsx`, `Clans.tsx`, `Community.tsx`, `Profile.tsx`, `Login.tsx`, `Signup.tsx`.
- `src/components/Layout.tsx`, `src/components/home.tsx`, and comprehensive `src/components/ui/` (Radix/shadcn components) + Storybook stories (`src/stories/`).
- `src/types/supabase.ts` + `@supabase/supabase-js` dependency for typed backend integration.

## 6. Architecture

*Reflects actual implemented frontend layers plus clearly marked planned backend/AI extensions.*

```mermaid
flowchart LR
  User["User"] --> Pages["React 18 + TS Pages\n(Dashboard, Roadmap, Practice,\nClans, Community, Profile)"]
  Pages --> UI["Radix / shadcn UI Layer\n+ Tailwind + Framer Motion"]
  Pages -.->|"Types Prepared"| Supa["Supabase Client\n(src/types/supabase.ts)"]
  Supa -.->|"Planned"| AI["Future AI Recommendation\n& Resume Analysis Layer"]
```

## 7. Technology Choices and Reasoning

| Layer | Verified Technology (`package.json` & repo) | Role |
|---|---|---|
| Core Frontend | React 18, TypeScript, Vite | Component architecture & typed pages |
| Styling & UI | Tailwind CSS, Radix UI / shadcn, Lucide React, Framer Motion | Accessible, consistent UI components & motion |
| Forms & Dates | `@hookform/resolvers`, `date-fns`, `react-day-picker` | Form validation & date utilities |
| Backend Prep | `@supabase/supabase-js` (`src/types/supabase.ts`) | Typed schema foundation for future sync/auth |
| Planned (Not Yet Built) | OpenAI API / LangChain (per README) | Explicitly deferred to future releases |

*Note: Repo README lists JavaScript/Chart.js from an earlier draft, while the inspected `package.json` and `src/` files confirm **TypeScript** and **Radix/shadcn UI**.*

## 8. Implementation and Important Components

- Multi-page SPA routes spanning `Dashboard`, `RoadmapView`, `Practice`, `Clans`, `Community`, `Profile`, `Login`, and `Signup`.
- Reusable UI library (`src/components/ui/*`) paired with component stories (`src/stories/*`).
- Recorded walkthrough demo: [youtu.be/hyPdoXk4sH4](https://youtu.be/hyPdoXk4sH4).

## 9. Technical Decisions and Trade-offs

See the **Decision Ledger** in the appendix below.

## 10. Results and Evidence

- Complete TypeScript frontend prototype verified in `github.com/shaa18/CareerCraft` (MIT license) and demoed on YouTube ([youtu.be/hyPdoXk4sH4](https://youtu.be/hyPdoXk4sH4)).
- *AI recommendations and live backend metrics are NOT claimed as implemented.*

## 11. Limitations

- **Build script quirk discovered during audit:** `package.json` currently has `"dev": ""` and `"build": "tsc ; build"` (missing the `vite` binary name in those scripts), which should be restored to `vite` / `tsc && vite build`.
- AI-powered recommendations and real-time backend sync remain planned.
- No CI/CD workflow or Dockerfile yet in this repository.

## 12. Lessons Learned

- Keeping README technology listings aligned with `package.json` and testing clean-clone npm scripts ensures visitors and reviewers see an accurate picture of what actually runs.

## 13. Future Improvements

- Fix `package.json` `dev`/`build`/`preview` scripts to invoke `vite`.
- Update README stack table to reflect TypeScript + Radix/shadcn accurately.
- Wire live Supabase authentication/persistence and add GitHub Actions CI build checks before adding AI recommendations.
