import type { Certificate, PortfolioData } from '../types/portfolio';

const certificateAssets = import.meta.glob('../assets/certificates/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const resumeFolderAssets = import.meta.glob('../assets/Resume/*.{pdf,PDF}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const rootAssetResumes = import.meta.glob('../assets/*[Rr]esume*.{pdf,PDF}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const resolvedResume =
  Object.entries(resumeFolderAssets)[0]?.[1] ??
  Object.entries(rootAssetResumes)[0]?.[1] ??
  '';

type CertificateDetails = Omit<Certificate, 'fileUrl' | 'fileType'>;

const certificateDetails: Record<string, CertificateDetails> = {
  'Nasa-Certificate.jpeg': {
    title: '2026 NASA Space Apps Challenge — Galactic Problem Solver',
    issuer: 'NASA Space Apps Challenge',
    issueDate: 'Nov 2026',
    credentialId: 'NASA-SPACE-APPS-2026',
    impactTag: 'Global Hackathon',
    skills: ['React', 'TypeScript', 'Satellite Telemetry UI', 'Sprint Delivery'],
    description:
      'Recognizes outstanding contribution during the global NASA Space Apps hackathon addressing Earth and space challenges. Highlights rapid 15-day frontend engineering, cross-team API integration, and satellite telemetry visualization on FlameGuard.',
  },
  'Research-certificate.jpeg': {
    title: 'GETSE-2026 Research Presentation — Post-Quantum Blockchain',
    issuer: 'Rajasthan Technical University, Kota & GEC Baran',
    issueDate: 'Apr 2026',
    credentialId: 'GETSE-2026',
    impactTag: 'Published Research',
    skills: ['Post-Quantum Cryptography', 'Blockchain Security', 'Technical Writing'],
    description:
      'Certifies formal research presentation on "Post-Quantum Blockchain Challenges and Solutions" at the GETSE-2026 National Conference. Covers quantum-resistant cryptographic threats, ledger architecture resilience, and peer-reviewed academic communication.',
  },
  'WhatsApp Image 2026-12-15 at 10.27.31 PM.jpeg': {
    title: 'Web Development Virtual Internship (4 Weeks)',
    issuer: 'CodSoft (ISO 9001:2015 Certified)',
    issueDate: 'Mar 2026',
    credentialId: '8c7c4ee',
    impactTag: 'Industry Internship',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    description:
      'Awarded for successfully completing a 4-week virtual internship in Web Development from Feb to Mar 2026. Demonstrates practical delivery of responsive landing pages, interactive UI components, and clean frontend fundamentals.',
  },
  'IBMGMdelForSD.jpeg': {
    title: 'IBM Granite Models for Software Development',
    issuer: 'IBM SkillsBuild',
    issueDate: 'Dec 2026',
    credentialId: 'ALM-COURSE_4058914',
    impactTag: 'AI for Engineering',
    skills: ['IBM Granite', 'AI Code Generation', 'Developer Workflows'],
    description:
      'Covers applying IBM Granite foundation models across practical software engineering and code-generation tasks. Builds hands-on proficiency in structured prompting, model output evaluation, and AI-assisted development workflows.',
  },
  'GenrativeArtificialInteligence.jpeg': {
    title: 'Generative Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    issueDate: 'Dec 2026',
    credentialId: 'PLAN-48EB3211A34F',
    impactTag: 'Generative AI',
    skills: ['Foundation Models', 'Prompt Engineering', 'Responsible AI'],
    description:
      'Explores core generative AI architectures, foundation model capabilities, and real-world content synthesis workflows. Strengthens skills in prompt design, practical LLM integration, and responsible AI governance.',
  },
  'GoogleCertificateForDataAnalyst.jpeg': {
    title: 'Google Analytics Certification',
    issuer: 'Google Digital Academy (Skillshop)',
    issueDate: 'Oct 2025',
    credentialId: '162614526',
    impactTag: 'Product Analytics',
    skills: ['GA4', 'Conversion Tracking', 'User Behavior Metrics'],
    description:
      'Validates mastery in configuring Google Analytics 4 properties, event measurement, and traffic attribution reporting. Builds practical capability in translating user-engagement telemetry into product and UI optimizations.',
  },
  'DeoliteCertificateDataAnalyst.jpeg': {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte via Forage',
    issueDate: 'Sep 2025',
    credentialId: '68d21acf2f786faf492dcbe0',
    impactTag: 'Data & Forensics',
    skills: ['Data Analysis', 'Forensic Technology', 'Insight Reporting'],
    description:
      'Completed simulated enterprise client tasks spanning forensic data analysis and structured anomaly investigation. Sharpens analytical problem-solving, spreadsheet/data interpretation, and executive-ready reporting.',
  },
  'K-HacksCertificate.jpeg': {
    title: 'K! Hacks 3.0 — Idea Submission',
    issuer: 'Anna University (AU), Chennai · Unstop',
    issueDate: '2026',
    credentialId: 'KHACKS-3.0',
    impactTag: 'National Hackathon',
    skills: ['Problem Framing', 'System Ideation', 'Rapid Prototyping'],
    description:
      'Recognizes participation in the national K! Hacks 3.0 idea-submission track organized by Anna University, Chennai. Demonstrates structured problem framing, technical solution architecture, and competitive pitching.',
  },
};

const certificates: Certificate[] = Object.entries(certificateAssets).map(([path, url]) => {
  const fileName = path.split('/').pop() ?? 'Certificate';
  const rawName = fileName.replace(/\.[^.]+$/, '');
  const fallbackTitle = rawName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const details = certificateDetails[fileName] ?? {
    title: fallbackTitle,
    issuer: 'Verified Credential',
    issueDate: 'Verified Asset',
    credentialId: rawName.toUpperCase().slice(0, 18),
    impactTag: 'Certificate',
    skills: ['Verified Credential'],
    description:
      'Verified certificate loaded directly from the portfolio assets directory. Inspect the interactive preview to view full issuer details and credential validation.',
  };
  const isImage = /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(fileName);

  return {
    ...details,
    fileUrl: url,
    fileType: isImage ? 'image' : 'pdf',
  };
});

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Harshita Rathore',
    firstName: 'HARSHITA',
    lastName: 'Rathore',
    headline: 'Full-Stack Software Engineer · React, TypeScript & Node.js',
    availabilityBadge: 'Available for SDE Internships & Full-Stack Roles • Class of 2028',
    bio: 'Production-minded engineer shipping typed React + TypeScript interfaces, automated Remotion/FFmpeg media pipelines, and resilient open-source PRs. 3 industry internships, NASA Space Apps Galactic Problem Solver, and published post-quantum research co-author.',
    location: 'India • Open to Remote & Relocation',
    email: 'harshitar713@gmail.com',
    whatsappUrl: 'https://wa.me/918824127624',
    githubUrl: 'https://github.com/harshita713lab',
    linkedinUrl: 'https://www.linkedin.com/in/harshita-rathore-cs/',
    resumeUrl: resolvedResume,
    resumeSummary: {
      degree: 'B.Tech in Computer Science and Engineering (Expected 2028)',
      cgpa: '7.79',
      highlights: [
        '3 internships across MERN stack, React UI engineering, and AI-assisted web workflows',
        'NASA Space Apps 2026 Galactic Problem Solver (FlameGuard)',
        'Published co-author (GETSE-2026) and open-source contributor (HeartFlow AI, google-gemini/cookbook)',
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
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java / C++)',
        'Database Management Systems (SQL)',
        'Web Engineering & Full-Stack Systems',
        'Computer Networks',
        'Operating Systems',
      ],
      highlights: [
        'Maintaining 7.79 CGPA while shipping production internships and hackathon builds',
        'Co-authored and presented post-quantum blockchain research at GETSE-2026',
        'Represented GEC Baran in national hackathons including NASA Space Apps & K! Hacks 3.0',
      ],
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
      outcome: 'Delivered clean telemetry views and earned the 2026 NASA Space Apps Galactic Problem Solver certificate.',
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
Developed the React and TypeScript frontend, while teammate Shridhan handled backend and deployment.`,
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      liveUrl: 'https://nasa-hackathon-flameguard.vercel.app',
      repoUrl: 'https://github.com/harshita713lab/NASA-Hackathon-flameguard',
      featured: true,
    },
    {
      slug: 'automated-video-reel-generator',
      title: 'Automated Video Reel Generator Pipeline',
      windowLabel: 'REMOTION + FFMPEG // AUTOMATED MEDIA ENGINE',
      metaTag: 'Production Build • 4 min read',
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
Automates video reel rendering using React components, Node.js, Remotion, and FFmpeg.`,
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
      outcome: 'Delivered low-latency live message synchronization across devices with clean room lifecycle isolation.',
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
Real-time private room chat application migrated to React and Firebase Realtime Database.`,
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
      period: 'Jun 2026 – Jul 2026',
      durationBadge: '45 Days • Production',
      techTags: ['React', 'Node.js', 'MERN', 'Remotion', 'FFmpeg'],
      highlights: [
        'Built responsive React service pages for five event categories.',
        'Developed a customer-support chatbot with API responses and a reliable fallback flow.',
        'Contributed to automated video generation using React, Remotion, and FFmpeg.',
      ],
    },
    {
      role: 'Virtual Web Development Intern',
      organization: 'CodSoft',
      category: 'internship',
      period: 'Feb 2026 – Mar 2026',
      durationBadge: '4 Weeks • Certified',
      techTags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      highlights: [
        'Completed a four-week virtual web development internship focused on responsive web experiences.',
        'Built landing pages and interactive UI components using HTML, CSS, and JavaScript.',
      ],
    },
    {
      role: 'Web Design with AI Tools Intern',
      organization: 'CAD DESK (Kota)',
      category: 'internship',
      period: 'Jun 2025',
      durationBadge: '15 Days',
      techTags: ['UI Prototyping', 'AI Workflows', 'Web Design'],
      highlights: [
        'Completed an intensive program in web design with AI tools, strengthening visual and layout fundamentals.',
        'Used AI-assisted workflows to explore page structures and refine web design concepts.',
      ],
    },
    {
      role: 'Co-Author — Post-Quantum Blockchain Challenges and Solutions',
      organization: 'GETSE-2026 / Book Publication (RTU Kota & GEC Baran)',
      category: 'research',
      period: 'Apr 2026',
      badgeLabel: 'Published Research • GETSE-2026',
      techTags: ['Post-Quantum Crypto', 'Blockchain Security', 'Research Paper'],
      highlights: [
        'Co-authored paper with Dr. Monika Sharma (lead author) and Nandini Kumari.',
        'Presented research findings at the National Conference GETSE-2026.',
        'Published in a peer-reviewed academic book volume.',
      ],
    },
    {
      role: 'Resilience Testing & Routing Fix (PR #9)',
      organization: 'HeartFlow AI',
      category: 'open_source',
      period: '2026',
      badgeLabel: 'Open Source • PR Merged/Submitted',
      techTags: ['Unit Testing', 'Edge Cases', 'Multilingual QA', 'Routing'],
      highlights: [
        'Added unit, edge-case, and multilingual resilience tests in PR #9.',
        'Implemented a routing fallback fix to prevent unhandled request failures.',
      ],
    },
    {
      role: 'AI Safety Guardrails Notebook Contribution',
      organization: 'google-gemini/cookbook',
      category: 'open_source',
      period: '2026',
      badgeLabel: 'Open Source • Google Gemini Cookbook',
      techTags: ['Gemini API', 'Safety Guardrails', 'Jupyter / Python'],
      proofUrl: 'https://github.com/google-gemini/cookbook',
      highlights: [
        'Submitted a safety guardrails notebook pull request to Google Gemini Cookbook.',
        'Demonstrated practical safety checks and prompt/response validation workflows.',
      ],
    },
  ],

  skills: {
    languages: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
    frontend: ['React', 'Tailwind CSS', 'Responsive UI', 'Accessibility'],
    backendAndDatabases: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs'],
    toolsAndWorkflows: ['Git', 'GitHub', 'Vite', 'Figma', 'FFmpeg', 'Remotion', 'AI-Assisted Development'],
  },

  certificates,
};
