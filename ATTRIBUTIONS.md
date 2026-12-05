# Third-Party Software & Asset Attributions

ASTRA's Aethermind 2026 Round 1 frontend prototype incorporates open-source libraries and openly licensed 3D/visual reference assets. Full credit and licensing information is preserved below and in [`public/models/cardiac-hero-credit.txt`](./public/models/cardiac-hero-credit.txt).

---

## 1. 3D Anatomical & Studio Environment Assets

### HuBMAP Human Reference Atlas — 3D Heart & Blood Vasculature (`public/models/cardiac-hero.glb`)
- **Creators:** Kristen Browne and Heidi Schlehlein (2024), Human BioMolecular Atlas Program (HuBMAP)
- **Source Models:**
  - *3D Reference Organ for Heart, Female v1.3* — [https://doi.org/10.48539/HBM449.SHRV.225](https://doi.org/10.48539/HBM449.SHRV.225)
  - *3D Reference Organ for Blood Vasculature, Female v1.3* — [https://doi.org/10.48539/HBM322.KKFC.394](https://doi.org/10.48539/HBM322.KKFC.394)
- **License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**) — [https://creativecommons.org/licenses/by/4.0/](https://creativecommons.org/licenses/by/4.0/)
- **Modifications Made:** Selected chamber, great vessel, and epicardial coronary meshes were combined, centered, normalized in scale, and rendered with procedural crystal glass, X-Ray, and wet clinical PBR shaders plus an illustrative rhythmic heartbeat animation for visual education previews.

### Studio Reflection Panorama (`public/images/heart-studio.webp`)
- **Creator:** Greg Zaal, Poly Haven
- **Source:** *Lebombo* HDRI / Panorama — [https://polyhaven.com/a/lebombo](https://polyhaven.com/a/lebombo)
- **License:** Creative Commons Zero (**CC0 1.0 Universal Public Domain**)

### Google Fonts Typography
- **Space Grotesk** (SIL Open Font License 1.1)
- **Inter** (SIL Open Font License 1.1)
- **JetBrains Mono** (SIL Open Font License 1.1)

---

## 2. Open-Source Frontend Software Libraries

All runtime and build dependencies included in `package.json` are open-source packages under permissive licenses:

| Package | Purpose | License |
| --- | --- | --- |
| `react` & `react-dom` | UI rendering library | MIT |
| `react-router-dom` | Client-side static SPA routing | MIT |
| `three` | WebGL 3D visual rendering | MIT |
| `@react-three/fiber` | React renderer for Three.js visual previews | MIT |
| `@react-three/drei` | Helper components (OrbitControls, Sparkles, useGLTF) | MIT |
| `framer-motion` | Declarative UI transitions and scroll animations | MIT |
| `lenis` | Inertial smooth scrolling for landing page UX | MIT |
| `lucide-react` | Crisp UI vector icons | ISC |
| `tailwindcss` & `@tailwindcss/vite` | Utility-first CSS styling | MIT |
| `vite` & `@vitejs/plugin-react` | Static frontend bundler | MIT |
| `typescript` | Static type checking | Apache-2.0 |
