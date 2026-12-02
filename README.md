# Harshita Rathore — Full-Stack Developer Portfolio

An editorial developer portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, featuring a Dark/Light theme switcher, interactive 3D starfield and section ambient particle canvases, project case-study dialogs, and a filterable verified certificates gallery.

---

## Project Structure

```text
Portfolio/
├── portfolio-app/                  # Runnable React + TypeScript + Vite web app
│   ├── public/
│   │   ├── certificates/           # Verified certificate PDFs and images
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Certificates.tsx    # Filterable credentials grid + file preview modal
│   │   │   ├── Contact.tsx         # Copy-to-clipboard channels + validated Direct Inbox form
│   │   │   ├── DossierBar.tsx      # Academic & resume quick-summary strip
│   │   │   ├── Experience.tsx      # Internships, research publication & open-source work
│   │   │   ├── Footer.tsx          # Copyright & back-to-top anchor
│   │   │   ├── Hero.tsx            # Editorial lockup, quick-glance stats & photo cutout stage
│   │   │   ├── Navbar.tsx          # Sticky glass navbar + persistent light/dark toggle
│   │   │   ├── ParticleCanvas.tsx  # Hero 3D starfield & per-section ambient geometry
│   │   │   ├── Projects.tsx        # Case-study cards + structured architecture dialog
│   │   │   └── Skills.tsx          # 4-column color-coded technical arsenal
│   │   ├── data/
│   │   │   └── portfolio.ts        # Strongly-typed portfolio content & certificates
│   │   ├── types/
│   │   │   └── portfolio.ts        # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── style.css               # Theme tokens, Tailwind v4 setup & editorial classes
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── PortfolioBasic.js               # Project architecture & CMS planning script
├── init-db.js                      # PostgreSQL schema & seed generator helper
├── portfolio-content.js            # CLI summary script for portfolio content
└── README.md
```

---

## Getting Started (Frontend App)

```bash
cd portfolio-app
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

### Production Build & Type Check

```bash
cd portfolio-app
npx tsc --noEmit
npm run build
npm run preview
```

---

## Implemented UI & Features

1. **Cool + Warm Editorial Design (`light` / `dark` themes)**
   - Honors OS `prefers-color-scheme` by default and includes a persistent navbar toggle backed by `<meta name="color-scheme">` and `localStorage`.
   - Alternating full-bleed sections (`#090D16` / `#0E1324` in dark mode, `#F4F8FC` / `#EBF2F9` in light mode) with glassmorphic cards and Playfair Display + Plus Jakarta Sans + Inter + JetBrains Mono typography.
2. **Interactive Starfield & Ambient Section Canvases**
   - Hero section renders cursor-reactive 4-point and 5-point twinkling stars with constellation lines.
   - Each section features tailored background geometry (diamonds, vertical light trails, hexagons, orbital rings) and respects `prefers-reduced-motion`.
3. **Engineering Case Studies (`01 // Projects`)**
   - Structured **Problem / Build / Outcome** cards with tech badges and a native `<dialog>` case-study view showing 3-layer architecture and key highlights.
4. **Experience, Research & Open Source (`02 // Career`)**
   - Highlights internships (Fotographiya Ventures, CodSoft, CAD DESK), GETSE-2026 research presentation & book publication, open-source PRs (`HeartFlow AI`, `google-gemini/cookbook`), and B.Tech CSE academic foundation.
5. **Technical Arsenal (`03 // Skills`)**
   - Categorized into Languages, Frontend, Backend & Databases, and Tools & AI Workflows.
6. **Verified Certificates Gallery (`04 // Certificates`)**
   - Filterable grid of 14 verified credentials hosted under `portfolio-app/public/certificates/` with an inline image/PDF preview `<dialog>`.
7. **Contact & Direct Inbox (`05 // Contact`)**
   - One-click email copy, LinkedIn/GitHub/WhatsApp direct links, and an accessible contact form with blur/submit validation.

---

## Root Utility Scripts

- `node portfolio-content.js` — Prints a structured summary of Harshita's profile, education, projects, experiences, skills, and certificates.
- `node PortfolioBasic.js` — Documents the full-stack CMS roadmap and data model blueprint.
- `node init-db.js` — Generates PostgreSQL DDL (`schema.sql`) and seed data templates for backend integration.
