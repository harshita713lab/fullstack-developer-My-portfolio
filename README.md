# Harshita Rathore — Full-Stack Software Developer Portfolio

An editorial developer portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, tailored for hiring engineers with a **Light-default** theme (plus Dark toggle), transparent scroll-reactive navbar, laptop-screen Hero featuring interactive twinkling star particles, 2-per-row Engineering Case Studies, and dedicated **Internships**, **Open Source & Research**, **Skills**, **Certificates**, and **Education** sections.

---

## Project Structure

```text
Portfolio/
├── portfolio-app/                  # Runnable React + TypeScript + Vite web app
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── certificates/       # Curated SWE/Web Dev certificate assets (imported via Vite)
│   │   │   └── profile.jpeg        # Portfolio portrait photo
│   │   ├── components/
│   │   │   ├── Certificates.tsx    # 6 high-impact SWE/Web Dev credentials + preview modal
│   │   │   ├── Contact.tsx         # Copy-to-clipboard email + validated Direct Inbox form
│   │   │   ├── Education.tsx       # B.Tech CSE degree, CGPA & core CS coursework
│   │   │   ├── Footer.tsx          # Copyright & back-to-top anchor
│   │   │   ├── Hero.tsx            # Laptop-height hero, starfield, proof metrics & portrait
│   │   │   ├── Internships.tsx     # Dedicated industry internships section
│   │   │   ├── Navbar.tsx          # Transparent-at-top -> glass-on-scroll navbar + theme toggle
│   │   │   ├── OpenSource.tsx      # Dedicated Open Source PRs & Research publication section
│   │   │   ├── ParticleCanvas.tsx  # Hero 4/5-point twinkling stars & per-section geometry
│   │   │   ├── Projects.tsx        # 2-per-row case-study cards + architecture dialog
│   │   │   └── Skills.tsx          # 4-column color-coded technical arsenal
│   │   ├── data/
│   │   │   └── portfolio.ts        # Strongly-typed portfolio content & Vite asset imports
│   │   ├── types/
│   │   │   └── portfolio.ts        # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── style.css               # Light-default tokens, Tailwind v4 setup & editorial classes
│   │   └── vite-env.d.ts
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

## Root Utility Scripts

- `node portfolio-content.js` — Prints a structured summary of Harshita's profile, education, projects, experiences, skills, and curated certificates.
- `node PortfolioBasic.js` — Documents the full-stack CMS roadmap and data model blueprint.
- `node init-db.js` — Generates PostgreSQL DDL (`schema.sql`) and seed data templates for backend integration.
