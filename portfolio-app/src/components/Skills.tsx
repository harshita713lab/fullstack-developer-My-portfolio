import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Skills() {
  const { skills } = portfolioData;

  const groups = [
    {
      title: 'LANGUAGES',
      items: skills.languages,
      accentClass: 'text-[var(--accent-cyan)]',
      dotClass: 'bg-[var(--accent-cyan)]',
    },
    {
      title: 'FRONTEND',
      items: skills.frontend,
      accentClass: 'text-[var(--accent-amber)]',
      dotClass: 'bg-[var(--accent-amber)]',
    },
    {
      title: 'BACKEND & DATABASES',
      items: skills.backendAndDatabases,
      accentClass: 'text-[var(--accent-emerald)]',
      dotClass: 'bg-[var(--accent-emerald)]',
    },
    {
      title: 'TOOLS & AI WORKFLOWS',
      items: skills.toolsAndWorkflows,
      accentClass: 'text-[var(--accent-rose)]',
      dotClass: 'bg-[var(--accent-rose)]',
    },
  ];

  return (
    <section id="skills" className="section-tone-a py-20 sm:py-24">
      <ParticleCanvas variant="hexagons" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <p className="section-eyebrow mb-3">04 // Technical Arsenal</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Tech Stack &amp; <span className="font-serif-editorial gradient-cool-warm">Engineering</span> Skills
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Clean, grouped capabilities across languages, modern frontend frameworks, backend services, and AI-assisted developer workflows.
          </p>
        </div>

        {/* 4-Column Color-Coded Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groups.map((group) => (
            <div key={group.title} className="card-tone-a editorial-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${group.dotClass}`} />
                  <h3 className={`font-mono-code text-xs font-semibold tracking-wider ${group.accentClass}`}>
                    {group.title}
                  </h3>
                </div>
                <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {group.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2" role="list">
                {group.items.map((item) => (
                  <span
                    key={item}
                    role="listitem"
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    {item}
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
