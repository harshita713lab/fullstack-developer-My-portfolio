import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function OpenSource() {
  const items = portfolioData.experiences.filter(
    (e) => e.category === 'open_source' || e.category === 'research'
  );

  return (
    <section id="opensource" className="section-tone-b py-18 sm:py-22">
      <ParticleCanvas variant="diamonds" />

      <div className="editorial-container relative z-10">
        <div className="mb-10">
          <p className="section-eyebrow mb-3">03 // Open Source &amp; Research</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Open-Source PRs &amp; <span className="font-serif-editorial gradient-cool-warm">Published</span> Research
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Upstream code contributions focused on test resilience, safety guardrails, and peer-reviewed research on post-quantum blockchain systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const isResearch = item.category === 'research';
            return (
              <article
                key={`${item.role}-${item.organization}`}
                className="card-tone-b editorial-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono-code text-[10px] px-2.5 py-1 rounded-md border ${
                        isResearch
                          ? 'border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)]'
                          : 'border-emerald-500/35 bg-emerald-500/10 text-[var(--accent-emerald)]'
                      }`}
                    >
                      {item.badgeLabel || item.category}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--text-muted)]">{item.period}</span>
                  </div>

                  <h3 className="font-display-sans text-lg font-bold text-[var(--text-main)] mb-1">
                    {item.role}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--accent-cyan)] mb-4">
                    {item.organization}
                  </p>

                  <ul className="space-y-2 mb-5" role="list">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.techTags?.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-code text-[10px] px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.proofUrl && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code text-[11px] font-medium text-[var(--accent-cyan)] hover:underline"
                    >
                      Repo ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
