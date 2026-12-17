import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Internships() {
  const internships = portfolioData.experiences.filter((e) => e.category === 'internship');

  return (
    <section id="internships" className="section-tone-a py-16 sm:py-22">
      <ParticleCanvas variant="trails" />

      <div className="editorial-container relative z-10">
        <div className="mb-12">
          <p className="section-eyebrow-warm mb-3">02 // Industry Internships</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Engineering <span className="font-serif-editorial gradient-cool-warm">Experience</span> Timeline
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Chronological progression across MERN stack product delivery, customer support automation, and responsive frontend engineering.
          </p>
        </div>

        {/* Vertical Engineering Timeline */}
        <div className="relative pl-6 sm:pl-8 lg:pl-0">
          {/* Mobile / Tablet Vertical Spine */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-indigo)] to-[var(--accent-amber)] opacity-45"
          />

          {/* Desktop Center-Left Vertical Spine */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[calc(33.333%-1px)] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-indigo)] to-[var(--accent-amber)] opacity-40"
          />

          <div className="space-y-10 sm:space-y-12">
            {internships.map((item, index) => (
              <article
                key={`${item.role}-${item.organization}`}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start group"
              >
                {/* Mobile Node Dot */}
                <span
                  aria-hidden="true"
                  className={`lg:hidden absolute -left-[22px] sm:-left-[30px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-[var(--bg-tone-a)] ${
                    index === 0
                      ? 'bg-[var(--accent-amber)]'
                      : index === 1
                      ? 'bg-[var(--accent-cyan)]'
                      : 'bg-[var(--accent-indigo)]'
                  }`}
                />

                {/* Left Chronology & Organization Rail */}
                <div className="lg:col-span-4 lg:pr-8 lg:text-right min-w-0">
                  <div className="flex flex-wrap lg:justify-end items-center gap-2 mb-2">
                    <span className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)]">
                      {item.period}
                    </span>
                    {item.durationBadge && (
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {item.durationBadge}
                      </span>
                    )}
                  </div>
                  <p className="font-display-sans text-base sm:text-lg font-bold text-[var(--accent-cyan)]">
                    {item.organization}
                  </p>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)] mt-1">
                    Stage 0{internships.length - index}
                  </p>
                </div>

                {/* Desktop Node Dot */}
                <span
                  aria-hidden="true"
                  className={`hidden lg:block absolute left-[calc(33.333%-8px)] top-2 w-4 h-4 rounded-full ring-4 ring-[var(--bg-tone-a)] transition-transform duration-300 group-hover:scale-125 ${
                    index === 0
                      ? 'bg-[var(--accent-amber)]'
                      : index === 1
                      ? 'bg-[var(--accent-cyan)]'
                      : 'bg-[var(--accent-indigo)]'
                  }`}
                />

                {/* Right Milestone Panel (Open Left-Accented Layout, Not a Card Grid) */}
                <div className="lg:col-span-8 lg:pl-8 min-w-0">
                  <div className="border-l-2 border-[var(--border-strong)] group-hover:border-[var(--accent-cyan)] pl-4 sm:pl-6 py-1 transition-colors">
                    <h3 className="font-display-sans text-lg sm:text-xl font-bold text-[var(--text-main)] mb-3">
                      {item.role}
                    </h3>

                    <ul className="space-y-2.5 mb-4" role="list">
                      {item.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span className="font-mono-code text-[var(--accent-amber)] mt-0.5 flex-shrink-0">
                            ▸
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {item.techTags && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
