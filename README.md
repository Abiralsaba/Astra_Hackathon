# ASTRA — Vision-Based Surgical Education (Aethermind 2026 Round 1 Prototype)

[![License: MIT](https://img.shields.io/badge/License-MIT-92db67.svg)](./LICENSE)
[![Round 1 Status](https://img.shields.io/badge/Aethermind%202026-Round%201%20Static%20UI%20Prototype-38bdf8.svg)](#round-1-development-status--compliance)
[![Deployment](https://img.shields.io/badge/Deploy-Vercel%20Ready-000000.svg)](#deployment-on-vercel)

**ASTRA** is an interactive medical education concept designed to make 3D anatomical exploration and surgical psychomotor training accessible through a standard web browser.

> **Important Prototype Status Disclosure (Aethermind 2026 — Round 1):**
> This repository contains **exclusively ASTRA's standalone Round 1 frontend prototype** — the landing page, responsive layouts, UI animations, static/visual 3D previews, and clickable interface mockups powered solely by **static mock data**.
>
> In strict compliance with **Aethermind 2026 Round 1 rules (prior to December 11, 2026 at 12:00 PM)**, this repository intentionally contains **zero functional computer vision, zero webcam capture or hand-tracking algorithms, zero surgical physics simulation engines, zero AI/ML runtime models, and zero backend, API, or database integrations**. All functional CV, surgical simulation physics, and backend services are reserved for Round 2.

---

## Round 1 Development Status & Compliance

| Competition Component | Rule Status (Before Dec 11, 2026 12:00 PM) | Status in This Repository |
| --- | --- | --- |
| Landing page | Allowed | **Included** (`/`) — full visual identity, typography, cosmic starfield, responsive layout |
| HTML, CSS & UI animations | Allowed | **Included** — Dr. Astra-Bot startup curtain, Lenis smooth scrolling, Framer Motion transitions |
| Clickable UI mockups | Allowed | **Included** — `/library`, `/library/:specialtyId`, `/briefing/:moduleId`, `/roadmap` |
| Static 3D visual previews | Allowed | **Included** — HuBMAP 3D heart visual shader switcher (`Crystal`, `Clinical`, `X-Ray`), slider-driven visual hand-to-instrument diagram, static diorama previews |
| Simulation interface with mock data | Allowed | **Included** — `/preview/:moduleId` clickable stage stepper with hardcoded mock telemetry HUD |
| Functional computer vision | Not allowed | **Strictly Excluded** — no MediaPipe, no webcam access (`getUserMedia`), no CV workers |
| Hand-tracking algorithms | Not allowed | **Strictly Excluded** — no landmark inference, no One Euro/Kalman filters, no gesture recognition |
| Functional surgical simulation | Not allowed | **Strictly Excluded** — no Rapier physics, no XPBD/SOFA soft-body solvers, no fulcrum IK or scoring engines |
| AI / ML implementation | Not allowed | **Strictly Excluded** — zero ML models, weights, or inference APIs |
| Backend, API & database integration | Not allowed | **Strictly Excluded** — zero Express servers, zero REST/WebSocket APIs, zero authentication or database code |

---

## What You Can Explore in This Clickable Prototype

1. **Animated Startup Curtain & Hero Showcase (`/`)**
   - Hardware-accelerated HTML5 Canvas **Dr. Astra-Bot** startup screen with a damped `00% → 100%` progress meter synchronized to 3D visual asset readiness.
   - Interactive **HuBMAP 3D Visual Heart Preview** (`Crystal`, `Clinical`, and `X-Ray` shader toggles; drag to orbit) flanked by illustrative mock Perfusion Index and Lead II ECG HUD cards.
2. **Interactive 3D Anatomy Visual Preview (`/#anatomy`)**
   - Rotate the 43,450-vertex HuBMAP cardiac mesh, switch visual shader layers, and click 5 anatomical landmarks (`LAD Artery`, `Aortic Arch`, `Pulmonary`, `SVC`, `LV Apex`) to inspect educational corridor notes.
3. **Visual Hand-to-Instrument UI Concept (`/#training-demo`)**
   - Slider-driven and auto-animated 3D visual diagram illustrating how future Round 2 bare-hand gestures will map onto `Forceps`, `Micro-Scalpel`, `Needle Driver`, and `Scissors` (strictly visual mockup — no webcam or CV).
4. **Clickable Curriculum Catalog & Procedure Briefings (`/library`, `/library/:specialtyId`, `/briefing/:moduleId`)**
   - Filterable 9-specialty surgical curriculum blueprint, static 3D workspace previews, training mode layout selectors, and planned learning objectives.
5. **Operating Room UI Mockup with Mock Data (`/preview/:moduleId`)**
   - Clickable multi-stage surgical HUD mockup (e.g., 4-stage Off-Pump CABG mockup) updating hardcoded mock accuracy, stability, perfusion, and instrument-rack indicators.
6. **Round 1 Status & Mock Dashboard (`/roadmap`)**
   - Transparent Round 1 vs. Round 2 scope breakdown alongside a static mock learner progress preview.

---

## Tech Stack (Pure Frontend)

- **Framework:** React 19, TypeScript 5, Vite 8
- **Routing:** React Router v7 (client-side SPA routing with Vercel rewrites)
- **Visual 3D Previews:** Three.js, React Three Fiber, Drei
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis Smooth Scroll, Lucide Icons

---

## Local Development & Build Verification

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Run TypeScript type check
npm run typecheck

# 4. Build standalone production bundle for deployment
npm run build

# 5. Preview production build locally (http://localhost:4173)
npm run preview
```

---

## Deployment on Vercel

This repository is pre-configured for zero-config static deployment on **Vercel** via [`vercel.json`](./vercel.json):

1. Import `https://github.com/Abiralsaba/Astra_Hackathon` in the [Vercel Dashboard](https://vercel.com/new).
2. Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` automatically configures SPA fallback rewrites (`/(.*) → /index.html`) so direct links to `/library`, `/briefing/...`, `/preview/...`, and `/roadmap` resolve cleanly, plus immutable caching for `/models/*` and `/images/*`.

---

## AI Tools & APIs Disclosure

In accordance with **Aethermind 2026** transparency rules:

- **Development-Time AI Coding Assistants Used:**
  - **Google Antigravity (Gemini-powered AI coding agent)** was used during development to assist with React/TypeScript UI prototyping, CSS layout & responsive styling, Three.js visual shader setup, smooth-scroll optimization, static code extraction, and documentation drafting.
  - All generated code, design decisions, visual assets, licensing compliance, and Round 1 exclusion boundaries were reviewed, edited, tested, and verified by the project author (**ABIR AL SABA**).
- **Runtime AI / ML APIs & Models Used:**
  - **None (`0`).** This Round 1 frontend prototype makes zero calls to any AI, LLM, computer-vision, or external backend APIs at runtime, and bundles zero ML weights or inference engines.

---

## Third-Party Software & Asset Attributions

- **3D Heart & Blood Vasculature Model (`public/models/cardiac-hero.glb`):** Adapted from the **HuBMAP Human Reference Atlas** by Kristen Browne and Heidi Schlehlein (2024) — *3D Reference Organ for Heart, Female v1.3* ([DOI: 10.48539/HBM449.SHRV.225](https://doi.org/10.48539/HBM449.SHRV.225)) and *3D Reference Organ for Blood Vasculature, Female v1.3* ([DOI: 10.48539/HBM322.KKFC.394](https://doi.org/10.48539/HBM322.KKFC.394)), licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- **Studio Reflection Map (`public/images/heart-studio.webp`):** *Lebombo* panorama by Greg Zaal, **Poly Haven** ([polyhaven.com/a/lebombo](https://polyhaven.com/a/lebombo)), licensed under **CC0 1.0 Public Domain**.
- **Full Attribution Ledger:** See [`ATTRIBUTIONS.md`](./ATTRIBUTIONS.md) and [`public/models/cardiac-hero-credit.txt`](./public/models/cardiac-hero-credit.txt).

---

## License

This project's original frontend source code is licensed under the **MIT License** — see [`LICENSE`](./LICENSE) for details. Third-party 3D assets retain their respective CC BY 4.0 / CC0 licenses as documented in [`ATTRIBUTIONS.md`](./ATTRIBUTIONS.md).
