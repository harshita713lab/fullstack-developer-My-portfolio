# Harshita Rathore — Full-Stack Software Developer Portfolio

An editorial developer portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, tailored for hiring engineers with a **Light-default** theme (plus Dark toggle), transparent scroll-reactive navbar, laptop-screen Hero featuring interactive twinkling star particles, 2-per-row Engineering Case Studies, and dedicated **Internships**, **Open Source & Research**, **Skills**, **Certificates**, and **Education** sections.

---

## Project Structure

```text
Portfolio/
├── portfolio-app/                 
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── certificates/       
│   │   │   └── profile.jpeg        
│   │   ├── components/
│   │   │   ├── Certificates.tsx    
│   │   │   ├── Contact.tsx         
│   │   │   ├── Education.tsx       
│   │   │   ├── Footer.tsx          
│   │   │   ├── Hero.tsx            
│   │   │   ├── Internships.tsx     
│   │   │   ├── Navbar.tsx          
│   │   │   ├── OpenSource.tsx      
│   │   │   ├── ParticleCanvas.tsx  
│   │   │   ├── Projects.tsx        
│   │   │   └── Skills.tsx          
│   │   ├── data/
│   │   │   └── portfolio.ts        
│   │   ├── types/
│   │   │   └── portfolio.ts       
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── style.css          
│   │   └── vite-env.d.ts
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── PortfolioBasic.js              
├── init-db.js                    
├── portfolio-content.js           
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
