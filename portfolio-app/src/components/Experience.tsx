import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Experience() {
  const { experiences, education } = portfolioData;
  const internships = experiences.filter((e) => e.category === 'internship');
  const otherAchievements = experiences.filter((e) => e.category !== 'internship');

  return (
    <section id="experience" className="section-tone-b py-20 sm:py-24">
      <ParticleCanvas variant="trails" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <p className="section-eyebrow-warm mb-3">02 // Career &amp; Achievements</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.65rem] mb-4">
            Experience, <span className="font-serif-editorial gradient-cool-warm">Hackathons</span> &amp; Open Source
          </h2>
          <div className="heading-accent-bar" />
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Internships */}
          <div className="lg:col-span-7 space-y-5">
            {internships.map((item) => (
              <article key={`${item.role}-${item.organization}`} className="card-tone-b editorial-card rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display-sans text-lg font-bold text-[var(--text-main)]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent-cyan)] mt-0.5">
                      {item.organization}
                    </p>
                  </div>
                  <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)] whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2" role="list">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right Column: Research, Open Source & Academic Foundation */}
          <div className="lg:col-span-5 space-y-5">
            {otherAchievements.map((item) => {
              const isResearch = item.category === 'research';
              return (
                <article key={`${item.role}-${item.organization}`} className="card-tone-b editorial-card rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono-code text-[11px] px-2.5 py-1 rounded-md border ${
                        isResearch
                          ? 'border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)]'
                          : 'border-emerald-500/35 bg-emerald-500/10 text-[var(--accent-emerald)]'
                      }`}
                    >
                      {item.badgeLabel || item.organization}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--text-muted)]">{item.period}</span>
                  </div>

                  <h3 className="font-display-sans text-base font-bold text-[var(--text-main)] mb-1">
                    {item.role}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-3">{item.organization}</p>

                  <ul className="space-y-2" role="list">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}

            {education.map((edu) => (
              <article key={edu.institution} className="card-tone-b editorial-card rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-sky-400/35 bg-sky-400/10 text-[var(--accent-cyan)]">
                    Academic Foundation
                  </span>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    Class of {edu.expectedGraduation}
                  </span>
                </div>
                <h3 className="font-display-sans text-base font-bold text-[var(--text-main)] mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[var(--accent-cyan)]">{edu.institution}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{edu.affiliation}</p>
                <p className="font-mono-code text-xs text-[var(--accent-amber)] mt-3">
                  CGPA: {edu.cgpa}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
