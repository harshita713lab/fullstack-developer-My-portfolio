import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function OpenSource() {
  const items = portfolioData.experiences.filter(
    (e) => e.category === 'open_source' || e.category === 'research'
  );

  return (
    <section id="opensource" className="section-tone-b py-16 sm:py-22">
      <ParticleCanvas variant="sparkles" />

      <div className="editorial-container relative z-10">
        <div className="mb-10">
          <p className="section-eyebrow mb-3">03 // Open Source &amp; Research</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Upstream PRs &amp; <span className="font-serif-editorial gradient-cool-warm">Published</span> Research
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Peer-reviewed post-quantum research paired with upstream open-source pull requests in test resilience and AI safety guardrails.
          </p>
        </div>

        {/* Clean 3-Column Feature Cards (No Nested Inner Cards — Bullet Points Directly Inside) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((item, idx) => {
            const isResearch = item.category === 'research';
            const topBarClass = isResearch
              ? 'from-amber-500 via-orange-400 to-amber-300'
              : idx === 1
              ? 'from-sky-500 via-cyan-400 to-indigo-500'
              : 'from-emerald-500 via-teal-400 to-sky-500';

            const badgeClass = isResearch
              ? 'border-amber-500/35 bg-amber-500/12 text-[var(--accent-amber)]'
              : 'border-emerald-500/35 bg-emerald-500/12 text-[var(--accent-emerald)]';

            const iconBgClass = isResearch
              ? 'bg-amber-500/12 border-amber-500/30 text-[var(--accent-amber)]'
              : 'bg-sky-500/12 border-sky-500/30 text-[var(--accent-cyan)]';

            const bulletClass = isResearch
              ? 'bg-[var(--accent-amber)]'
              : 'bg-[var(--accent-cyan)]';

            return (
              <article
                key={`${item.role}-${item.organization}`}
                className={`card-tone-b editorial-card rounded-2xl overflow-hidden flex flex-col justify-between min-w-0 ${
                  items.length % 2 === 1 && idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Top Gradient Accent Stripe */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${topBarClass}`} />

                  <div className="p-6">
                    {/* Top Row: Icon + Badge + Year */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${iconBgClass}`}
                          aria-hidden="true"
                        >
                          {isResearch ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                          )}
                        </div>
                        <span className={`font-mono-code text-[10px] font-semibold px-2.5 py-1 rounded-md border truncate ${badgeClass}`}>
                          {item.badgeLabel || item.category}
                        </span>
                      </div>

                      <span className="font-mono-code text-xs text-[var(--text-muted)] flex-shrink-0 pt-1">
                        {item.period}
                      </span>
                    </div>

                    {/* Title & Org */}
                    <h3 className="font-display-sans text-lg font-bold text-[var(--text-main)] mb-1.5 leading-snug">
                      {item.role}
                    </h3>
                    <p className="font-mono-code text-xs font-semibold text-[var(--accent-cyan)] mb-4">
                      {item.organization}
                    </p>

                    {/* Clean Bullet Points Directly on Card Body (No Inner Box) */}
                    <ul className="space-y-2.5 mb-2" role="list">
                      {item.highlights.map((highlight, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${bulletClass}`} />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Tags & Proof Link */}
                <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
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

                  {item.proofUrl ? (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code text-[11px] font-semibold text-[var(--accent-cyan)] hover:underline flex-shrink-0"
                    >
                      View Repo ↗
                    </a>
                  ) : (
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] flex-shrink-0">
                      {isResearch ? 'Peer-Reviewed' : 'Upstream PR'}
                    </span>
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
