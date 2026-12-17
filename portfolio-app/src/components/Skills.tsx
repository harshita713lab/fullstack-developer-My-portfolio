import type { ReactNode } from 'react';
import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

function SkillIcon({ name }: { name: string }) {
  const iconMap: Record<string, ReactNode> = {
    HTML5: (
      <svg className="w-4 h-4 text-[#E34F26]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2H3zm14.3 5.7H8.7l.2 2.4h8.2l-.6 6.8-4.5 1.3-4.5-1.3-.3-3.5h2.3l.2 1.8 2.3.7 2.4-.7.3-2.9H6.8l-.6-6.9h11.3l-.2 2.3z" />
      </svg>
    ),
    CSS3: (
      <svg className="w-4 h-4 text-[#1572B6]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2H3zm14.2 5.6l-.3 2.3-4.9 2.1h4.6l-.5 5.4-4.1 1.2-4.1-1.2-.3-3.1h2.2l.1 1.6 2.1.6 2.1-.6.2-2.4H7.6l-.2-2.2 4.7-2H7.1l-.2-2.3h10.3z" />
      </svg>
    ),
    JavaScript: (
      <svg className="w-4 h-4 text-[#F7DF1E]" viewBox="0 0 24 24" fill="currentColor">
        <rect width="20" height="20" x="2" y="2" rx="3" />
        <path fill="#0F172A" d="M10.5 16.7c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.4h1.5v4.4zm3.8 2.1c-1.4 0-2.4-.6-2.9-1.6l1.2-.7c.3.6.8.9 1.6.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.2.9-2.1 2.4-2.1 1.1 0 1.9.4 2.4 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.2 1.2 2.2 2.4 0 1.4-1.1 2.2-2.8 2.2z" />
      </svg>
    ),
    TypeScript: (
      <svg className="w-4 h-4 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
        <rect width="20" height="20" x="2" y="2" rx="3" />
        <path fill="#FFFFFF" d="M6 10.5h5.5V12H9.6v6H7.9v-6H6v-1.5zm8.9 7.6c-1.2 0-2.1-.4-2.7-1l.9-1.2c.5.4 1 .7 1.7.7.7 0 1.1-.3 1.1-.7 0-.5-.3-.7-1.2-1l-.6-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.2.9-2.1 2.4-2.1 1 0 1.8.3 2.4.9l-.9 1.1c-.4-.3-.9-.6-1.4-.6-.6 0-.9.2-.9.6s.3.6 1.1.9l.6.2c1.3.5 2 1 2 2.2 0 1.4-1 2.3-2.7 2.3z" />
      </svg>
    ),
    Java: (
      <svg className="w-4 h-4 text-[#EA2D2E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10h11v4a5 5 0 01-5 5H10a5 5 0 01-5-5v-4zm11 1h2a2 2 0 010 4h-2M8 6c0-1.5 2-1.5 2-3m3 3c0-1.5 2-1.5 2-3M4 21h14" />
      </svg>
    ),
    'C++': (
      <svg className="w-4 h-4 text-[#00599C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <path strokeLinecap="round" d="M10.5 14.5a3 3 0 110-5M14 12h3m-1.5-1.5v3" />
      </svg>
    ),
    SQL: (
      <svg className="w-4 h-4 text-[#0284C7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
    React: (
      <svg className="w-4 h-4 text-[#06B6D4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
    'Tailwind CSS': (
      <svg className="w-4 h-4 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
      </svg>
    ),
    'Responsive UI': (
      <svg className="w-4 h-4 text-[#D97706]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="14" height="11" rx="2" />
        <rect x="15" y="9" width="7" height="11" rx="1.5" />
        <path strokeLinecap="round" d="M6 19h5" />
      </svg>
    ),
    Accessibility: (
      <svg className="w-4 h-4 text-[#8B5CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="5" r="1.8" fill="currentColor" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 9h14M12 9v5m0 0l-3 6m3-6l3 6" />
      </svg>
    ),
    'Node.js': (
      <svg className="w-4 h-4 text-[#22C55E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15V9l6 6V9" />
      </svg>
    ),
    'Express.js': (
      <svg className="w-4 h-4 text-[var(--text-main)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8l6 8M10 8l-6 8M14 14h6a2 2 0 10-2-4c-2 0-4 2-4 4s1.5 3 4 3c1.2 0 2-.4 2.5-1" />
      </svg>
    ),
    MongoDB: (
      <svg className="w-4 h-4 text-[#10B981]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C9.5 6.2 7 9.5 7 13.8c0 3.2 2.1 5.7 4.4 6.5v1.7h1.2v-1.7c2.3-.8 4.4-3.3 4.4-6.5C17 9.5 14.5 6.2 12 2zm0 16.2c-.3-2.4-.3-6.6 0-11 .3 4.4.3 8.6 0 11z" />
      </svg>
    ),
    Firebase: (
      <svg className="w-4 h-4 text-[#F59E0B]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.5 18.2L8.3 3.4c.1-.5.8-.6 1-.1l2.2 4.3 3.7-3.5c.4-.4 1-.1 1.1.4l2.2 13.7-6.5 3.6-6.5-3.6z" />
      </svg>
    ),
    'REST APIs': (
      <svg className="w-4 h-4 text-[#0EA5E9]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-3-3m3 3l-3 3M16 17H4m0 0l3 3m-3-3l3-3" />
      </svg>
    ),
    Git: (
      <svg className="w-4 h-4 text-[#F05032]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="8" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <path d="M6 8.2v7.6M8.2 7.2l7.6 1.2" />
      </svg>
    ),
    GitHub: (
      <svg className="w-4 h-4 text-[var(--text-main)]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    Vite: (
      <svg className="w-4 h-4 text-[#A855F7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
      </svg>
    ),
    Figma: (
      <svg className="w-4 h-4 text-[#EC4899]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 3h3v6H9a3 3 0 010-6zM12 3h3a3 3 0 010 6h-3V3zM9 9h3v6H9a3 3 0 010-6zM9 15h3v3a3 3 0 11-3-3z" />
        <circle cx="15" cy="12" r="3" />
      </svg>
    ),
    FFmpeg: (
      <svg className="w-4 h-4 text-[#16A34A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" />
      </svg>
    ),
    Remotion: (
      <svg className="w-4 h-4 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" />
      </svg>
    ),
    'AI-Assisted Development': (
      <svg className="w-4 h-4 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.8L18.6 9.6l-4.8 1.8L12 16.2l-1.8-4.8L5.4 9.6l4.8-1.8L12 3zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z" />
      </svg>
    ),
  };

  return (
    <span className="inline-flex items-center justify-center flex-shrink-0" aria-hidden="true">
      {iconMap[name] ?? (
        <svg className="w-4 h-4 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
        </svg>
      )}
    </span>
  );
}

export function Skills() {
  const { skills } = portfolioData;

  const groups = [
    {
      index: '01',
      title: 'Languages',
      subtitle: 'Typed application logic & CS fundamentals',
      items: skills.languages,
      accentClass: 'text-[var(--accent-cyan)]',
      dotClass: 'bg-[var(--accent-cyan)]',
      badgeHover: 'hover:border-sky-500/50 hover:bg-sky-500/10',
    },
    {
      index: '02',
      title: 'Frontend Architecture',
      subtitle: 'Accessible, responsive component systems',
      items: skills.frontend,
      accentClass: 'text-[var(--accent-amber)]',
      dotClass: 'bg-[var(--accent-amber)]',
      badgeHover: 'hover:border-amber-500/50 hover:bg-amber-500/10',
    },
    {
      index: '03',
      title: 'Backend & Databases',
      subtitle: 'APIs, real-time sync & data persistence',
      items: skills.backendAndDatabases,
      accentClass: 'text-[var(--accent-emerald)]',
      dotClass: 'bg-[var(--accent-emerald)]',
      badgeHover: 'hover:border-emerald-500/50 hover:bg-emerald-500/10',
    },
    {
      index: '04',
      title: 'Tooling & AI Workflows',
      subtitle: 'Media pipelines, versioning & prototyping',
      items: skills.toolsAndWorkflows,
      accentClass: 'text-[var(--accent-indigo)]',
      dotClass: 'bg-[var(--accent-indigo)]',
      badgeHover: 'hover:border-indigo-500/50 hover:bg-indigo-500/10',
    },
  ];

  return (
    <section id="skills" className="section-tone-a py-16 sm:py-22">
      <ParticleCanvas variant="hexagons" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <p className="section-eyebrow mb-3">04 // Technical Arsenal</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Tech Stack &amp; <span className="font-serif-editorial gradient-cool-warm">Categorized</span> Skills
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Structured capability matrix across programming languages, UI engineering, backend APIs, and automated media workflows.
          </p>
        </div>

        {/* Categorized Horizontal Skill Bands with Individual Tech Icons */}
        <div className="border-t border-[var(--border-strong)] divide-y divide-[var(--border-hairline)]">
          {groups.map((group) => (
            <div
              key={group.title}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
            >
              {/* Left Category Rail */}
              <div className="md:col-span-4 min-w-0">
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {group.index}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${group.dotClass}`} />
                  <h3 className={`font-display-sans text-base sm:text-lg font-bold ${group.accentClass}`}>
                    {group.title}
                  </h3>
                  <span className="font-mono-code text-[11px] px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--text-muted)]">
                    {group.items.length}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] pl-7">{group.subtitle}</p>
              </div>

              {/* Right Interactive Pill Matrix with Skill Icons */}
              <div className="md:col-span-8 flex flex-wrap gap-2.5 min-w-0" role="list">
                {group.items.map((item) => (
                  <span
                    key={item}
                    role="listitem"
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-main)] transition-all duration-200 ${group.badgeHover}`}
                  >
                    <SkillIcon name={item} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
