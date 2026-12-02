// scripts/portfolio-content.js
// Run from portfolio-app root: node scripts/portfolio-content.js

const portfolioContent = {
  profile: {
    fullName: "Harshita Rathore",
    headline: "B.Tech CS Student • Software & Full-Stack Web Developer",
    bio: "Building responsive web applications, clean user interfaces, and practical software projects while learning backend systems and engineering workflows.",
    location: "India • Open to Remote",
    email: "harshitar713@gmail.com",
    whatsappUrl: "https://wa.me/918824127624",
    githubUrl: "https://github.com/harshita713lab",
    linkedinUrl: "https://www.linkedin.com/in/harshita-rathore-cs/",
    resumeUrl: "https://drive.google.com/file/d/1gMgzLgOyhsFgmI4WtwVMnu7eZ6HAorW5/view?usp=drive_link",
    resumeSummary: {
      degree: "B.Tech in Computer Science and Engineering (Expected 2028)",
      cgpa: "7.79",
      highlights: [
        "Internships in web development and MERN stack workflows",
        "Hackathon participation and team builds (FlameGuard, RakshaLink)",
        "Co-authored published research on post-quantum blockchain and open-source PRs"
      ]
    }
  },

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Government Engineering College, Baran",
      affiliation: "Rajasthan Technical University, Kota",
      expectedGraduation: "2028",
      cgpa: "7.79"
    }
  ],

  projects: [
    {
      slug: "flameguard",
      title: "FlameGuard",
      summary: "Built the frontend interface with React and TypeScript over 15 days for the 2026 NASA Space Apps Challenge with team GalaxyByeolbit.",
      storyMarkdown: "## Overview\nBuilt over 15 days as part of team GalaxyByeolbit for the 2026 NASA Space Apps Challenge.\n\n## My Contribution\nDeveloped the React and TypeScript frontend, while teammate Shridhan handled backend and deployment.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://nasa-hackathon-flameguard.vercel.app",
      repoUrl: "https://github.com/harshita713lab/NASA-Hackathon-flameguard",
      featured: true
    },
    {
      slug: "automated-video-reel-generator",
      title: "Automated Video Reel Generator",
      summary: "Programmatic video reel generation workflow built using React, Node.js, Remotion, and FFmpeg.",
      storyMarkdown: "## What It Does\nAutomates video reel rendering using React components, Node.js, Remotion, and FFmpeg.",
      techStack: ["React", "Node.js", "Remotion", "FFmpeg"],
      repoUrl: "https://github.com/harshita713lab/Auto-reel-generator",
      featured: true
    },
    {
      slug: "shieldconnect",
      title: "ShieldConnect",
      summary: "Real-time private-room messaging web application built with React and Firebase Realtime Database.",
      storyMarkdown: "## Overview\nReal-time private room chat application migrated to React and Firebase Realtime Database.",
      techStack: ["React", "Firebase Realtime Database"],
      liveUrl: "https://shield-connect-app.netlify.app/",
      repoUrl: "https://github.com/harshita713lab/realtime-secret-chat-app-",
      featured: false
    }
  ],

  experiences: [
    {
      role: "Web Development & MERN Stack Intern",
      organization: "Fotographiya Ventures",
      category: "internship",
      period: "Jun 2026 - Aug 2026",
      highlights: [
        "Built responsive React service pages (including Anniversary, Birthday, Maternity, Roka, and Corporate Events)",
        "Built a hybrid API and fallback customer support chatbot",
        "Worked on an automated video reel generator using React, Node.js, Remotion, and FFmpeg"
      ]
    },
    {
      role: "Virtual Web Development Intern",
      organization: "CodSoft",
      category: "internship",
      period: "Feb 2026 - Mar 2026",
      highlights: [
        "Completed a 4-week virtual web development internship building responsive web pages and UI components"
      ]
    },
    {
      role: "Web Design with AI Tools Intern",
      organization: "CAD DESK (Kota)",
      category: "internship",
      period: "Jun 2025",
      highlights: [
        "Completed a 15-day internship focused on web design workflows with AI tools"
      ]
    },
    {
      role: "Co-Author — Post-Quantum Blockchain Challenges and Solutions",
      organization: "GETSE-2026 / Book Publication",
      category: "research",
      period: "2026",
      highlights: [
        "Co-authored paper with Dr. Monika Sharma (main author) and classmate Nandini Kumari; presented at GETSE-2026 and later published in a book"
      ]
    },
    {
      role: "Open-Source Contributor",
      organization: "HeartFlow AI & google-gemini/cookbook",
      category: "open_source",
      period: "2026",
      highlights: [
        "Contributed unit, edge-case, and multilingual resilience tests (PR #9) plus a routing fallback fix in HeartFlow AI",
        "Submitted a safety guardrails notebook pull request to google-gemini/cookbook"
      ]
    }
  ],

  skills: {
    languagesAndFrontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Java", "C++"],
    backendAndDatabases: ["Node.js", "Express.js", "MongoDB", "SQL", "Firebase", "REST APIs"],
    toolsAndWorkflows: ["Git", "GitHub", "Vite", "Figma", "FFmpeg", "Remotion", "AI-Assisted Development"]
  },

  certificates: [
    { title: "2026 NASA Space Apps Challenge — Galactic Problem Solver", issuer: "NASA Space Apps Challenge", issueDate: "Nov 2026" },
    { title: "MERN Stack Development Internship (45 Days)", issuer: "Fotographiya Ventures Pvt. Ltd.", issueDate: "Jul 2026" },
    { title: "Web Development Virtual Internship (4 Weeks)", issuer: "CodSoft", issueDate: "Mar 2026" },
    { title: "GETSE-2026 Research Presentation — Post-Quantum Blockchain", issuer: "RTU Kota & GEC Baran", issueDate: "Apr 2026" },
    { title: "Data Analytics Job Simulation", issuer: "Deloitte (via Forage)", issueDate: "Sep 2025" },
    { title: "Google Analytics Certification", issuer: "Google Digital Academy (Skillshop)", issueDate: "Oct 2025" },
    { title: "120-Hour No-Code Web App Development (Bubble.io)", issuer: "Reliance Foundation Skilling Academy", issueDate: "Oct 2025" },
    { title: "Web Design with AI Tools & Internship Portfolio", issuer: "CAD DESK Kota", issueDate: "Jun 2025" },
    { title: "Microsoft Interview Preparation", issuer: "Unstop", issueDate: "2025" },
    { title: "K! Hacks 3.0 — Idea Submission", issuer: "Anna University (AU), Chennai", issueDate: "2026" },
    { title: "NationBuilding Case Study Competition 2026", issuer: "NationBuilding / Unstop", issueDate: "2026" },
    { title: "Tata Crucible Campus Quiz 2025 — Prelims Level 1", issuer: "Tata Crucible / Internshala", issueDate: "Nov 2025" },
    { title: "Rajasthan State Certificate in Information Technology (RS-CIT)", issuer: "VMOU Kota", issueDate: "Feb 2025" },
    { title: "District-Level Kala Utsav — 1st Place (Solo Acting)", issuer: "Samagra Shiksha Abhiyan, Baran", issueDate: "Oct 2022" }
  ]
};

function printContentSummary(data) {
  const educationList = data.education || [];
  const certificatesList = data.certificates || [];

  console.log(`\n=== PORTFOLIO CONTENT FOR: ${data.profile.fullName.toUpperCase()} ===\n`);
  console.log(`Headline: ${data.profile.headline}`);
  console.log(`Education (${educationList.length}):`, educationList.map((ed) => `${ed.degree} - ${ed.institution}`).join(" | "));
  console.log(`Projects (${data.projects.length}):`, data.projects.map((p) => p.title).join(", "));
  console.log(`Experiences (${data.experiences.length}):`, data.experiences.map((e) => `${e.role} @ ${e.organization}`).join(" | "));
  console.log(`Certificates (${certificatesList.length}):`, certificatesList.length ? certificatesList.map((c) => c.title).join(", ") : "None added yet");
  console.log(`Skills Groups: Languages/Frontend (${data.skills.languagesAndFrontend.length}), Backend/DB (${data.skills.backendAndDatabases.length}), Tools (${data.skills.toolsAndWorkflows.length})\n`);
}

if (require.main === module) {
  printContentSummary(portfolioContent);
}

module.exports = portfolioContent;