export interface Profile {
  fullName: string;
  firstName: string;
  lastName: string;
  headline: string;
  availabilityBadge: string;
  bio: string;
  location: string;
  email: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  resumeSummary: {
    degree: string;
    cgpa: string;
    highlights: string[];
  };
}

export interface Education {
  degree: string;
  institution: string;
  affiliation: string;
  expectedGraduation: string;
  cgpa: string;
  coursework: string[];
  highlights: string[];
}

export interface ProjectArchitecture {
  frontend: string;
  logicApi: string;
  dataInfra: string;
}

export interface Project {
  slug: string;
  title: string;
  windowLabel: string;
  metaTag: string;
  date: string;
  summary: string;
  problem: string;
  build: string;
  outcome: string;
  challenges: string;
  highlights: string[];
  architecture: ProjectArchitecture;
  storyMarkdown: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface Experience {
  role: string;
  organization: string;
  category: 'internship' | 'hackathon' | 'open_source' | 'research';
  period: string;
  durationBadge?: string;
  badgeLabel?: string;
  techTags?: string[];
  proofUrl?: string;
  highlights: string[];
}

export interface Skills {
  languages: string[];
  frontend: string[];
  backendAndDatabases: string[];
  toolsAndWorkflows: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  impactTag: string;
  description: string;
  skills: string[];
  fileUrl: string;
  fileType: 'image' | 'pdf';
}

export interface PortfolioData {
  profile: Profile;
  education: Education[];
  projects: Project[];
  experiences: Experience[];
  skills: Skills;
  certificates: Certificate[];
}
