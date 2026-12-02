// setup-portfolio.js
// Run with: node setup-portfolio.js

const fs = require("fs");
const path = require("path");

const rootDir = path.join(process.cwd(), "portfolio-app");

const portfolioPlan = {
  projectName: "Personal Developer Portfolio & CMS",
  targetUsers: ["Recruiters", "Hiring Managers", "Software Engineers", "Collaborators"],
  adminAccessAndSecurity: {
    publicUiVisibility: "Public navbar aur pages par koi Admin/Studio button nahi dikhega; normal users ko sirf portfolio, projects, stories, certificates, resume aur contact options dikhenge.",
    howAdminOpensPanel: "Aap direct URL (/admin ya studio route) open karke apni email/password se login karengi; sirf logged-in admin session par edit/studio options dikhenge.",
    backendProtection: "Har admin write/read route (POST/PUT/DELETE/messages/analytics) backend par valid admin token check karega, warna 401/403 return karega."
  },
  accessControl: {
    public: ["View portfolio", "Read project story/blog", "Open Live/GitHub links", "View/download resume", "Send contact message", "Log page visit"],
    adminOnly: ["Create/edit/delete projects, experience, skills, certificates", "Upload new resume PDF", "Read contact messages", "View visitor analytics"]
  },
  dataModels: [
    { name: "Profile", fields: ["fullName", "headline", "bio", "socials", "activeResumeUrl"] },
    { name: "Project", fields: ["slug", "title", "summary", "storyMarkdown", "techStack", "liveUrl", "repoUrl"] },
    { name: "Experience", fields: ["role", "organization", "category", "period", "highlights"] },
    { name: "Skill", fields: ["name", "category", "order"] },
    { name: "Certificate", fields: ["title", "issuer", "issueDate", "credentialId", "verifyUrl"] },
    { name: "ContactMessage", fields: ["senderName", "senderEmail", "message", "createdAt"] },
    { name: "VisitorLog", fields: ["path", "referrer", "eventName", "visitedAt"] }
  ],
  apiEndpoints: [
    "GET /api/portfolio",
    "GET /api/projects/:slug",
    "POST /api/contact",
    "POST /api/analytics/visit",
    "POST /api/auth/login",
    "POST /api/admin/projects",
    "PUT /api/admin/projects/:id",
    "DELETE /api/admin/projects/:id",
    "GET /api/admin/messages",
    "GET /api/admin/analytics/summary"
  ],
  phases: [
    { phase: 1, name: "Skeleton & Git Setup", tasks: ["Create client/server folders", "Configure .env & .gitignore", "Init Git repo"] },
    { phase: 2, name: "Database & Models", tasks: ["Provision DB/CMS", "Define schemas", "Seed initial data"] },
    { phase: 3, name: "Backend API & Auth", tasks: ["Build public routes", "Add admin auth middleware", "Test with Postman/curl"] },
    { phase: 4, name: "Frontend & Admin Integration", tasks: ["Wire API to UI", "Build project blog/detail view", "Keep admin hidden & verify no-code updates"] },
    { phase: 5, name: "Deploy & QA", tasks: ["Deploy client & server", "Test contact form & resume download", "Add link to LinkedIn"] }
  ]
};

const planScriptContent = `// scripts/plan-portfolio.js
// Run with: node scripts/plan-portfolio.js

const portfolioPlan = ${JSON.stringify(portfolioPlan, null, 2)};

function printPlan(plan) {
  console.log(\`\\n=== \${plan.projectName.toUpperCase()} ===\\n\`);
  console.log("Target Users:", plan.targetUsers.join(", "));

  if (plan.adminAccessAndSecurity) {
    console.log("\\n--- Admin Visibility & Security ---");
    console.log("• Public UI:", plan.adminAccessAndSecurity.publicUiVisibility);
    console.log("• Admin Entry:", plan.adminAccessAndSecurity.howAdminOpensPanel);
    console.log("• Backend Guard:", plan.adminAccessAndSecurity.backendProtection);
  }

  console.log("\\nPublic Capabilities:", plan.accessControl.public.join(" | "));
  console.log("Admin-Only Capabilities:", plan.accessControl.adminOnly.join(" | "));

  console.log("\\n--- Data Models ---");
  plan.dataModels.forEach((model) => {
    console.log(\`• \${model.name}: \${model.fields.join(", ")}\`);
  });

  console.log("\\n--- API Endpoints ---");
  plan.apiEndpoints.forEach((endpoint) => {
    console.log(\`• \${endpoint}\`);
  });

  console.log("\\n--- Development Phases ---");
  plan.phases.forEach((step) => {
    console.log(\`Phase \${step.phase} (\${step.name}): \${step.tasks.join(" -> ")}\`);
  });
}

printPlan(portfolioPlan);
`;

const structure = {
  ".gitignore": "node_modules/\n.env\ndist/\n.DS_Store\n",
  ".env.example": "PORT=5000\nDATABASE_URL=your_database_url\nJWT_SECRET=your_secret_key\nADMIN_EMAIL=harshita@example.com\nALLOWED_ORIGIN=http://localhost:5173\n",
  "README.md": "# Harshita Rathore - Portfolio & CMS\n\nFull-stack personal portfolio with hidden admin content management.\n",
  "scripts/plan-portfolio.js": planScriptContent,

  // Frontend (Client) Structure
  "client/index.html": "<!doctype html>\n<html>\n  <head><title>Harshita Portfolio</title></head>\n  <body><div id=\"root\"></div></body>\n</html>\n",
  "client/src/main.tsx": "// React entry point\n",
  "client/src/App.tsx": "// Main App component\n",
  "client/src/types/portfolio.ts": "export interface Project {\n  id: string;\n  slug: string;\n  title: string;\n  summary: string;\n  storyMarkdown: string;\n  liveUrl: string;\n  repoUrl: string;\n}\n",
  "client/src/services/api.ts": "// API fetch functions\nconst API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';\n",
  "client/src/components/Navbar.tsx": "// Navbar Component\n",
  "client/src/components/Hero.tsx": "// Hero Component\n",
  "client/src/components/ProjectCard.tsx": "// Project Card Component\n",
  "client/src/components/ExperienceSection.tsx": "// Experience Component\n",
  "client/src/components/SkillsSection.tsx": "// Skills Component\n",
  "client/src/components/CertificateCard.tsx": "// Certificate Card Component\n",
  "client/src/components/ContactSection.tsx": "// Contact Section Component\n",
  "client/src/pages/HomePage.tsx": "// Home Page\n",
  "client/src/pages/ProjectDetailPage.tsx": "// Project Case Study / Blog Page\n",
  "client/src/pages/AdminDashboard.tsx": "// Admin CMS Dashboard\n",

  // Backend (Server) Structure
  "server/src/server.js": "const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/api/health', (req, res) => res.json({ status: 'OK' }));\n\nconst PORT = process.env.PORT || 5000;\napp.listen(PORT, () => console.log(`Server running on port ${PORT}`));\n",
  "server/src/config/db.js": "// Database connection config\n",
  "server/src/middleware/auth.js": "// Admin JWT verification middleware\n",
  "server/src/models/schema.sql": "-- SQL Tables for Profile, Projects, Experience, Skills, Certificates, Messages, Visitors\n",
  "server/src/routes/portfolioRoutes.js": "// Public GET routes for portfolio data\n",
  "server/src/routes/contactRoutes.js": "// POST route for contact form\n",
  "server/src/routes/analyticsRoutes.js": "// POST route for visitor tracking\n",
  "server/src/routes/adminRoutes.js": "// Protected CRUD routes for admin only\n"
};

function createProjectSkeleton() {
  console.log("🚀 Creating Portfolio Project Structure...\n");

  Object.entries(structure).forEach(([relativePath, content]) => {
    const fullPath = path.join(rootDir, relativePath);
    const dir = path.dirname(fullPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, content, "utf8");
      console.log(`✅ Created: ${relativePath}`);
    } else {
      console.log(`⚠️ Skipped (already exists): ${relativePath}`);
    }
  });

  console.log("\n🎉 Done! Ab 'cd portfolio-app' karke apna kaam start kar sakte hain.");
}

function printPlan(plan) {
  console.log(`\n=== ${plan.projectName.toUpperCase()} ===\n`);
  console.log("Target Users:", plan.targetUsers.join(", "));

  if (plan.adminAccessAndSecurity) {
    console.log("\n--- Admin Visibility & Security ---");
    console.log("• Public UI:", plan.adminAccessAndSecurity.publicUiVisibility);
    console.log("• Admin Entry:", plan.adminAccessAndSecurity.howAdminOpensPanel);
    console.log("• Backend Guard:", plan.adminAccessAndSecurity.backendProtection);
  }

  console.log("\nPublic Capabilities:", plan.accessControl.public.join(" | "));
  console.log("Admin-Only Capabilities:", plan.accessControl.adminOnly.join(" | "));

  console.log("\n--- Data Models ---");
  plan.dataModels.forEach((model) => {
    console.log(`• ${model.name}: ${model.fields.join(", ")}`);
  });

  console.log("\n--- API Endpoints ---");
  plan.apiEndpoints.forEach((endpoint) => {
    console.log(`• ${endpoint}`);
  });

  console.log("\n--- Development Phases ---");
  plan.phases.forEach((step) => {
    console.log(`Phase ${step.phase} (${step.name}): ${step.tasks.join(" -> ")}`);
  });
}

createProjectSkeleton();
printPlan(portfolioPlan);