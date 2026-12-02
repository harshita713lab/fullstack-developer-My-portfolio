import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Internships() {
  const internships = portfolioData.experiences.filter((e) => e.category === 'internship');

  return (
    <section id="internships" className="section-tone-a py-18 sm:py-22">
      <ParticleCanvas variant="trails" />

      <div className="editorial-container relative z-10">
        <div className="mb-10">
          <p className="section-eyebrow-warm mb-3">02 // Industry Internships</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Engineering <span className="font-serif-editorial gradient-cool-warm">Experience</span> &amp; Shipping
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Hands-on product engineering across MERN stack applications, customer support automation, and responsive React UI systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {internships.map((item) => (
            <article
              key={`${item.role}-${item.organization}`}
              className="card-tone-a editorial-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)]">
                    {item.period}
                  </span>
                  {item.durationBadge && (
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      {item.durationBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-display-sans text-lg font-bold text-[var(--text-main)] mb-1">
                  {item.role}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent-cyan)] mb-4">
                  {item.organization}
                </p>

                <ul className="space-y-2.5 mb-5" role="list">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.techTags && (
                <div className="pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap gap-1.5">
                  {item.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
