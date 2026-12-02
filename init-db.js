// scripts/init-db.js
// Run from portfolio-app root: node scripts/init-db.js

const fs = require("fs");
const path = require("path");

const projectRoot = process.cwd();
const schemaPath = path.join(projectRoot, "server", "src", "models", "schema.sql");
const seedJsonPath = path.join(projectRoot, "server", "src", "models", "seed-data.json");

const sqlSchema = `-- Portfolio Database Schema (PostgreSQL style)

CREATE TABLE IF NOT EXISTS profiles (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  headline VARCHAR(200) NOT NULL,
  bio TEXT NOT NULL,
  location VARCHAR(120),
  email VARCHAR(160),
  whatsapp_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  resume_url TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  title VARCHAR(180) NOT NULL,
  summary TEXT NOT NULL,
  story_markdown TEXT NOT NULL,
  tech_stack TEXT[] DEFAULT '{}',
  live_url TEXT,
  repo_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS experiences (
  id SERIAL PRIMARY KEY,
  role VARCHAR(160) NOT NULL,
  organization VARCHAR(160) NOT NULL,
  category VARCHAR(50) NOT NULL,
  period VARCHAR(100) NOT NULL,
  highlights TEXT[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(80) NOT NULL,
  display_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certificates (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  issuer VARCHAR(160) NOT NULL,
  issue_date VARCHAR(50),
  credential_id VARCHAR(120),
  verify_url TEXT
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  sender_name VARCHAR(140) NOT NULL,
  sender_email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS visitor_logs (
  id SERIAL PRIMARY KEY,
  path VARCHAR(255) NOT NULL,
  referrer TEXT,
  event_name VARCHAR(100) DEFAULT 'page_view',
  visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

const initialSeedData = {
  profile: {
    fullName: "Harshita Rathore",
    headline: "Software & Full-Stack Web Developer",
    bio: "B.Tech Computer Science student building responsive web apps, clean UIs, and practical software projects.",
    location: "India • Open to Remote",
    email: "harshita@example.com",
    whatsappUrl: "https://wa.me/910000000000",
    githubUrl: "https://github.com/your-username",
    linkedinUrl: "https://linkedin.com/in/your-username",
    resumeUrl: "/resume.pdf"
  },
  projects: [
    {
      slug: "flameguard",
      title: "FlameGuard",
      summary: "Frontend interface built with React and TypeScript for the 2026 NASA Space Apps Challenge.",
      storyMarkdown: "## Overview\nBuilt the frontend experience with team GalaxyByeolbit.\n\n## What I Built\nResponsive UI views and interactive project screens.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://nasa-hackathon-flameguard.vercel.app",
      repoUrl: "https://github.com/your-username/flameguard",
      featured: true
    },
    {
      slug: "automated-video-reel-generator",
      title: "Automated Video Reel Generator",
      summary: "Workflow combining React, Node.js, Remotion, and FFmpeg to generate video reels.",
      storyMarkdown: "## Problem\nManual reel editing takes time.\n\n## Solution\nProgrammatic video generation pipeline.",
      techStack: ["React", "Node.js", "Remotion", "FFmpeg"],
      liveUrl: "",
      repoUrl: "https://github.com/your-username/reel-generator",
      featured: true
    }
  ],
  experiences: [
    {
      role: "Web Development & MERN Stack Intern",
      organization: "Fotographiya Ventures",
      category: "internship",
      period: "Jun 2026 - Aug 2026",
      highlights: [
        "Built responsive React service pages and a customer support chatbot",
        "Worked on automated video reel generation with React, Node.js, Remotion, and FFmpeg"
      ]
    },
    {
      role: "Virtual Web Development Intern",
      organization: "CodSoft",
      category: "internship",
      period: "Feb 2026 - Mar 2026",
      highlights: ["Built responsive web pages and interactive UI components"]
    }
  ],
  skills: [
    { name: "HTML5 & CSS3", category: "Frontend", displayOrder: 1 },
    { name: "JavaScript & TypeScript", category: "Languages", displayOrder: 2 },
    { name: "React & Tailwind CSS", category: "Frontend", displayOrder: 3 },
    { name: "Node.js & Express", category: "Backend & Databases", displayOrder: 4 },
    { name: "Git & GitHub", category: "Tools & AI Workflows", displayOrder: 5 }
  ],
  certificates: [
    {
      title: "Google Analytics Certification",
      issuer: "Google Digital Academy",
      issueDate: "2025",
      credentialId: "162614526",
      verifyUrl: ""
    },
    {
      title: "120-Hour No-Code Web App Development (Bubble.io)",
      issuer: "Reliance Foundation Skilling Academy",
      issueDate: "2025",
      credentialId: "RFSA000303583",
      verifyUrl: ""
    }
  ]
};

function writeFileSafe(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content, "utf8");
  console.log(`✅ Written: ${path.relative(projectRoot, filePath)}`);
}

function runInitDbScript() {
  if (!fs.existsSync(path.join(projectRoot, "server"))) {
    console.error("❌ 'server' folder nahi mila. Pehle 'cd portfolio-app' karke phir yeh script chalayein.");
    process.exit(1);
  }

  writeFileSafe(schemaPath, sqlSchema);
  writeFileSafe(seedJsonPath, JSON.stringify(initialSeedData, null, 2) + "\n");
  console.log("\n🎉 Schema aur seed data ready hain! Ab backend API aur frontend connect kar sakte hain.");
}

runInitDbScript();