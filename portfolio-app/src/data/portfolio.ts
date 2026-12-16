import type { Certificate, PortfolioData } from '../types/portfolio';

const certificateAssets = import.meta.glob('../assets/certificates/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const resumeAssets = import.meta.glob('../assets/Resume/*.{pdf,PDF}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const resolvedResume = Object.entries(resumeAssets)[0]?.[1] ?? '';

type CertificateDetails = Omit<Certificate, 'fileUrl' | 'fileType'>;

const certificateDetails: Record<string, CertificateDetails> = {
  'DeoliteCertificateDataAnalyst.jpeg': {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte via Forage',
    issueDate: 'Sep 2025',
    credentialId: '68d21acf2f786faf492dcbe0',
    impactTag: 'Data & Forensics',
    description:
      'Completed practical tasks in data analysis and forensic technology. Builds skills in analytical investigation, interpreting evidence, and communicating data-led findings.',
  },
  'GenrativeArtificialInteligence.jpeg': {
    title: 'Generative Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    issueDate: 'Dec 2026',
    credentialId: 'PLAN-48EB3211A34F',
    impactTag: 'Generative AI',
    description:
      'Covers generative AI concepts and how AI models create useful content. Develops familiarity with prompting, model capabilities, and responsible AI use.',
  },
  'GoogleCertificateForDataAnalyst.jpeg': {
    title: 'Google Analytics Certification',
    issuer: 'Google Digital Academy (Skillshop)',
    issueDate: 'Oct 2025',
    credentialId: '162614526',
    impactTag: 'Product Analytics',
    description:
      'Covers measuring and interpreting website or app activity with Google Analytics. Builds skills in reading analytics reports and turning engagement data into decisions.',
  },
  'IBMGMdelForSD.jpeg': {
    title: 'IBM Granite Models for Software Development',
    issuer: 'IBM SkillsBuild',
    issueDate: 'Dec 2026',
    credentialId: 'ALM-COURSE_4058914',
    impactTag: 'AI for Development',
    description:
      'Introduces IBM Granite models and their use in software development workflows. Builds skills in applying generative AI to coding tasks and evaluating model output.',
  },
  'K-HacksCertificate.jpeg': {
    title: 'K! Hacks 3.0 — Idea Submission',
    issuer: 'Anna University (AU), Chennai · Unstop',
    issueDate: '2026',
    credentialId: 'KHACKS-3.0',
    impactTag: 'National Hackathon',
    description:
      'Recognizes participation in the K! Hacks 3.0 idea-submission track. Highlights early-stage problem framing, solution ideation, and communicating a project concept.',
  },
  'Nasa-Certificate.jpeg': {
    title: '2026 NASA Space Apps Challenge — Galactic Problem Solver',
    issuer: 'NASA Space Apps Challenge',
    issueDate: 'Nov 2026',
    credentialId: 'NASA-SPACE-APPS-2026',
    impactTag: 'Global Hackathon',
    description:
      'Recognizes outstanding participation addressing challenges on Earth and in space. Demonstrates collaborative problem-solving, innovation, and work on a global challenge.',
  },
  'Research-certificate.jpeg': {
    title: 'GETSE-2026 Research Presentation — Post-Quantum Blockchain',
    issuer: 'Rajasthan Technical University, Kota & GEC Baran',
    issueDate: 'Apr 2026',
    credentialId: 'GETSE-2026',
    impactTag: 'Published Research',
    description:
      'Presented research on post-quantum blockchain challenges and solutions at GETSE-2026. Covers blockchain security, post-quantum considerations, and technical research communication.',
  },
  'WhatsApp Image 2026-12-15 at 10.27.31 PM.jpeg': {
    title: 'GETSE-2026 Research Presentation — Alternate Scan',
    issuer: 'Rajasthan Technical University, Kota & GEC Baran',
    issueDate: 'Apr 2026',
    credentialId: 'GETSE-2026-ALT',
    impactTag: 'Research Certificate',
    description:
      'An additional scan of the GETSE-2026 research presentation certificate, included as a separate asset. It documents the post-quantum blockchain presentation and the same research communication skills.',
  },
};

const certificates: Certificate[] = Object.entries(certificateAssets).map(([path, url]) => {
  const fileName = path.split('/').pop() ?? 'Certificate';
  const rawName = fileName.replace(/\.[^.]+$/, '');
  const fallbackTitle = rawName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const details = certificateDetails[fileName] ?? {
    title: fallbackTitle,
    issuer: 'Verified Credential',
    issueDate: 'Date shown on certificate',
    credentialId: rawName.toUpperCase().slice(0, 18),
    impactTag: 'Certificate',
    description:
      'Credential details are shown in the certificate preview. This asset is included directly from the certificates folder.',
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
        'Co-authored paper with Dr. Monika Sharma (lead author) and Nandini Kumari; presented at the National Conference GETSE-2026 and published in a peer-reviewed book volume',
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
        'Contributed unit, edge-case, and multilingual resilience tests (PR #9) along with a routing fallback fix to prevent unhandled request failures',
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
        'Submitted a safety guardrails notebook pull request demonstrating practical guardrails and safe prompt/response workflows for Gemini developers',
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
