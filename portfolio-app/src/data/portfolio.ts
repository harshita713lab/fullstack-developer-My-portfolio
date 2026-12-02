import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Harshita Rathore',
    firstName: 'HARSHITA',
    lastName: 'Rathore',
    headline: 'Software & Full-Stack Web Developer',
    availabilityBadge: 'Available for SDE & Web Dev Roles • 2027/2028',
    bio: 'Building scalable React & TypeScript apps, AI workflows, and secure web systems. NASA Space Apps Galactic Problem Solver, open-source contributor & published research co-author.',
    location: 'India • Open to Remote',
    email: 'harshitar713@gmail.com',
    whatsappUrl: 'https://wa.me/918824127624',
    githubUrl: 'https://github.com/harshita713lab',
    linkedinUrl: 'https://www.linkedin.com/in/harshita-rathore-cs/',
    resumeUrl: 'https://drive.google.com/file/d/1gMgzLgOyhsFgmI4WtwVMnu7eZ6HAorW5/view?usp=drive_link',
    resumeSummary: {
      degree: 'B.Tech in Computer Science and Engineering (Expected 2028)',
      cgpa: '7.79',
      highlights: [
        'Internships in web development and MERN stack workflows',
        'NASA Space Apps 2026 Galactic Problem Solver & team builds (FlameGuard)',
        'Co-authored published research on post-quantum blockchain and open-source PRs',
      ],
    },
  },

  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Government Engineering College, Baran',
      affiliation: 'Rajasthan Technical University, Kota',
      expectedGraduation: '2028',
      cgpa: '7.79',
    },
  ],

  projects: [
    {
      slug: 'flameguard',
      title: 'FlameGuard: Wildfire Risk & Satellite Telemetry Interface',
      windowLabel: 'FLAMEGUARD // SATELLITE TELEMETRY',
      metaTag: 'NASA Space Apps 2026 • 5 min read',
      date: '2026',
      summary: 'Built the frontend interface with React and TypeScript over 15 days for the 2026 NASA Space Apps Challenge with team GalaxyByeolbit.',
      problem: 'Emergency responders need fast, clear visual alerts from dense orbital thermal anomaly feeds.',
      build: 'Architected a modular React & TypeScript frontend over a 15-day sprint with Team GalaxyByeolbit.',
      outcome: 'Delivered clean telemetry views and coordinated live API integration with backend deployment.',
      challenges: 'Coordinating frontend and backend contracts in a distributed team under strict hackathon timelines with evolving requirements.',
      highlights: [
        'Built React & TypeScript UI modules over a 15-day NASA Space Apps sprint',
        'Structured clean component interfaces for satellite data visualization',
        'Deployed live web application on Vercel with responsive layouts',
        'Collaborated seamlessly across frontend UI and backend API boundaries',
      ],
      architecture: {
        frontend: 'React, TypeScript, Tailwind CSS',
        logicApi: 'REST Telemetry Integration, Typed State Hooks',
        dataInfra: 'Vercel Edge Hosting, GitHub Workflow',
      },
      storyMarkdown: `## Overview
Built over 15 days as part of team GalaxyByeolbit for the 2026 NASA Space Apps Challenge.

## My Contribution
Developed the React and TypeScript frontend, while teammate Shridhan handled backend and deployment.

## What I Learned
- Rapid prototyping under extreme time pressure
- Coordinating frontend/backend interfaces in a distributed team
- Making architectural decisions with incomplete requirements`,
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      liveUrl: 'https://nasa-hackathon-flameguard.vercel.app',
      repoUrl: 'https://github.com/harshita713lab/NASA-Hackathon-flameguard',
      featured: true,
    },
    {
      slug: 'automated-video-reel-generator',
      title: 'Automated Video Reel Generator Pipeline',
      windowLabel: 'REMOTION + FFMPEG // AUTOMATED MEDIA ENGINE',
      metaTag: 'Internship Build • 4 min read',
      date: 'Aug 2026',
      summary: 'Programmatic video reel generation workflow built using React, Node.js, Remotion, and FFmpeg.',
      problem: 'Manual reel editing takes hours when content teams need consistent branded videos at scale.',
      build: 'Engineered a JSON-driven rendering pipeline where React defines layouts, Remotion renders frames, and FFmpeg encodes output.',
      outcome: 'Reduced video reel production from hours of manual editing to minutes of automated rendering.',
      challenges: 'Synchronizing dynamic text transitions, media timing, and FFmpeg encoding parameters reliably inside Node.js workflows.',
      highlights: [
        'Declarative React scene compositions driven by structured JSON payloads',
        'Frame-accurate video rendering via Remotion and Node.js',
        'Automated post-processing and encoding through FFmpeg',
        'Reusable templates tailored for multiple event categories',
      ],
      architecture: {
        frontend: 'React Compositions, Remotion Studio',
        logicApi: 'Node.js Render Orchestrator, JSON Configs',
        dataInfra: 'FFmpeg Encoding Pipeline',
      },
      storyMarkdown: `## What It Does
Automates video reel rendering using React components, Node.js, Remotion, and FFmpeg.

## The Problem
Manual reel editing takes hours. Content creators need a way to generate consistent, branded video content at scale.

## The Solution
Built a programmatic pipeline where React components define the visual layout, Remotion handles the frame-by-frame rendering, and FFmpeg encodes the final video. The system accepts JSON configurations for text, images, transitions, and timing — producing ready-to-post reels in minutes instead of hours.`,
      techStack: ['React', 'Node.js', 'Remotion', 'FFmpeg'],
      liveUrl: '',
      repoUrl: 'https://github.com/harshita713lab/Auto-reel-generator',
      featured: true,
    },
    {
      slug: 'shieldconnect',
      title: 'ShieldConnect: Private-Room Real-Time Messaging App',
      windowLabel: 'SHIELDCONNECT // PRIVATE ROOM MESSAGING',
      metaTag: 'Realtime Security • 4 min read',
      date: '2026',
      summary: 'Real-time private-room messaging web application built with React and Firebase Realtime Database.',
      problem: 'Public chat tools often persist sensitive conversations or expose room metadata longer than intended.',
      build: 'Built a React + Firebase Realtime Database room messaging app with invite links and client-side message encryption.',
      outcome: 'Delivered low-latency live message synchronization across devices with a distraction-free interface.',
      challenges: 'Managing real-time listener cleanup, connection state transitions, and room isolation across concurrent clients.',
      highlights: [
        'Private rooms accessible via unique invite links',
        'Instant real-time sync powered by Firebase Realtime Database',
        'End-to-end encryption for message payloads',
        'Clean React Context + custom hook state management',
      ],
      architecture: {
        frontend: 'React, Context API, Custom Hooks',
        logicApi: 'Client-Side Encryption, Room Lifecycle',
        dataInfra: 'Firebase Realtime Database, Netlify',
      },
      storyMarkdown: `## Overview
Real-time private room chat application migrated to React and Firebase Realtime Database.

## Key Features
- Private rooms with unique invite links
- Real-time message sync across devices
- End-to-end encryption for message content
- Clean, distraction-free UI

## Tech Decisions
Chose Firebase Realtime Database over Firestore for its simpler real-time subscriptions and lower latency for chat use cases. React Context + custom hooks manage connection state and message synchronization.`,
      techStack: ['React', 'Firebase Realtime DB', 'JavaScript', 'Tailwind CSS'],
      liveUrl: 'https://shield-connect-app.netlify.app/',
      repoUrl: 'https://github.com/harshita713lab/realtime-secret-chat-app-',
      featured: true,
    },
  ],

  experiences: [
    {
      role: 'Web Development & MERN Stack Intern',
      organization: 'Fotographiya Ventures Pvt. Ltd.',
      category: 'internship',
      period: 'Jun 2026 - Jul 2026',
      highlights: [
        'Completed 45-day MERN stack internship building responsive React service pages (Anniversary, Birthday, Maternity, Roka, Corporate Events)',
        'Built a hybrid API and fallback customer support chatbot',
        'Worked on an automated video reel generator using React, Node.js, Remotion, and FFmpeg',
      ],
    },
    {
      role: 'Virtual Web Development Intern',
      organization: 'CodSoft',
      category: 'internship',
      period: 'Feb 2026 - Mar 2026',
      highlights: [
        'Completed a 4-week virtual web development internship building responsive web pages and UI components',
      ],
    },
    {
      role: 'Web Design with AI Tools Intern',
      organization: 'CAD DESK (Kota)',
      category: 'internship',
      period: 'Jun 2025',
      highlights: [
        'Completed a 15-day internship focused on web design workflows with AI tools',
      ],
    },
    {
      role: 'Co-Author — Post-Quantum Blockchain Challenges and Solutions',
      organization: 'GETSE-2026 / Book Publication',
      category: 'research',
      period: 'Apr 2026',
      badgeLabel: 'Published Book Chapter • GETSE-2026',
      highlights: [
        'Co-authored paper with Dr. Monika Sharma (main author) and classmate Nandini Kumari; presented at GETSE-2026 (RTU Kota & GEC Baran) and later published in a book',
      ],
    },
    {
      role: 'Open-Source Contributor',
      organization: 'HeartFlow AI & google-gemini/cookbook',
      category: 'open_source',
      period: '2026',
      badgeLabel: 'Open Source Contributions',
      highlights: [
        'Contributed unit, edge-case, and multilingual resilience tests (PR #9) plus a routing fallback fix in HeartFlow AI',
        'Submitted a safety guardrails notebook pull request to google-gemini/cookbook',
      ],
    },
  ],

  skills: {
    languages: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
    frontend: ['React', 'Tailwind CSS', 'Responsive UI', 'Accessibility'],
    backendAndDatabases: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs'],
    toolsAndWorkflows: ['Git', 'GitHub', 'Vite', 'Figma', 'FFmpeg', 'Remotion', 'AI-Assisted Development'],
  },

  certificates: [
    {
      title: '2026 NASA Space Apps Challenge — Galactic Problem Solver',
      issuer: 'NASA Space Apps Challenge',
      issueDate: 'Nov 2026',
      credentialId: 'NASA-SPACE-APPS-2026',
      category: 'Hackathons & Research',
      fileUrl: '/certificates/nasa-space-apps-2026.pdf',
      fileType: 'pdf',
    },
    {
      title: 'MERN Stack Development Internship (45 Days)',
      issuer: 'Fotographiya Ventures Pvt. Ltd.',
      issueDate: 'Jul 2026',
      credentialId: 'FOTO-MERN-2026',
      category: 'Internships & Tech',
      fileUrl: '/certificates/fotographiya-internship.jpeg',
      fileType: 'image',
    },
    {
      title: 'Web Development Virtual Internship (4 Weeks)',
      issuer: 'CodSoft (ISO 9001:2015 / MSME)',
      issueDate: 'Mar 2026',
      credentialId: '8c7c4ee',
      category: 'Internships & Tech',
      fileUrl: '/certificates/codsoft-web-dev.pdf',
      fileType: 'pdf',
    },
    {
      title: 'GETSE-2026 Research Presentation — Post-Quantum Blockchain',
      issuer: 'Rajasthan Technical University, Kota & GEC Baran',
      issueDate: 'Apr 2026',
      credentialId: 'GETSE-2026',
      category: 'Hackathons & Research',
      fileUrl: '/certificates/getse-2026-research.jpeg',
      fileType: 'image',
    },
    {
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte (via Forage)',
      issueDate: 'Sep 2025',
      credentialId: '68d21acf2f786faf492dcbe0',
      category: 'Internships & Tech',
      fileUrl: '/certificates/deloitte-data-analytics.pdf',
      fileType: 'pdf',
    },
    {
      title: 'Google Analytics Certification',
      issuer: 'Google Digital Academy (Skillshop)',
      issueDate: 'Oct 2025',
      credentialId: '162614526',
      category: 'Internships & Tech',
      fileUrl: '/certificates/google-analytics.png',
      fileType: 'image',
    },
    {
      title: '120-Hour No-Code Web App Development (Bubble.io)',
      issuer: 'Reliance Foundation Skilling Academy • Skill India / NSDC',
      issueDate: 'Oct 2025',
      credentialId: 'RFSA000303583',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/bubble-nocode-reliance.pdf',
      fileType: 'pdf',
    },
    {
      title: 'Web Design with AI Tools & Internship Portfolio',
      issuer: 'CAD DESK Kota • Fotographiya • CodSoft',
      issueDate: '2025–2026',
      credentialId: 'INTERNSHIP-COMPENDIUM',
      category: 'Internships & Tech',
      fileUrl: '/certificates/all-internship-certificates.pdf',
      fileType: 'pdf',
    },
    {
      title: 'Microsoft Interview Preparation',
      issuer: 'Unstop',
      issueDate: '2025',
      credentialId: 'UNSTOP-MS-PREP',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/microsoft-interview-prep.pdf',
      fileType: 'pdf',
    },
    {
      title: 'K! Hacks 3.0 — Idea Submission',
      issuer: 'Anna University (AU), Chennai • Unstop',
      issueDate: '2026',
      credentialId: 'KHACKS-3.0',
      category: 'Hackathons & Research',
      fileUrl: '/certificates/khacks-3-0.pdf',
      fileType: 'pdf',
    },
    {
      title: 'NationBuilding Case Study Competition 2026',
      issuer: 'NationBuilding • Unstop',
      issueDate: '2026',
      credentialId: 'NATIONBUILDING-2026',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/nationbuilding-2026.pdf',
      fileType: 'pdf',
    },
    {
      title: 'Tata Crucible Campus Quiz 2025 — Prelims Level 1',
      issuer: 'Tata Crucible • Internshala',
      issueDate: 'Nov 2025',
      credentialId: 'TATA-CRUCIBLE-2025',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/tata-crucible-2025.pdf',
      fileType: 'pdf',
    },
    {
      title: 'Rajasthan State Certificate in Information Technology (RS-CIT)',
      issuer: 'Vardhman Mahaveer Open University, Kota (85%)',
      issueDate: 'Feb 2025',
      credentialId: '2024/0468793',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/rscit-vmou.jpeg',
      fileType: 'image',
    },
    {
      title: 'District-Level Kala Utsav — 1st Place (Solo Acting)',
      issuer: 'Samagra Shiksha Abhiyan, District Baran',
      issueDate: 'Oct 2022',
      credentialId: 'KALA-UTSAV-2022',
      category: 'Competitions & Courses',
      fileUrl: '/certificates/kala-utsav-award.jpg',
      fileType: 'image',
    },
  ],
};
