import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Education() {
  const { education } = portfolioData;
  if (education.length === 0) return null;

  return (
    <section id="education" className="section-tone-a py-16 sm:py-22">
      <ParticleCanvas variant="triangles" />

      <div className="editorial-container relative z-10">
        <div className="mb-10">
          <p className="section-eyebrow mb-3">06 // Academic Foundation</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Computer Science <span className="font-serif-editorial gradient-cool-warm">Education</span>
          </h2>
          <div className="heading-accent-bar" />
        </div>

        <div className="space-y-10">
          {education.map((edu) => (
            <article
              key={edu.institution}
              className="border-t border-b border-[var(--border-strong)] py-8 sm:py-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Degree & Metrics Column */}
                <div className="lg:col-span-7 min-w-0">
                  <div className="grid grid-cols-2 sm:inline-grid sm:grid-cols-2 gap-3 mb-6">
                    <div className="px-4 py-3 rounded-xl border border-amber-500/30 bg-amber-500/10">
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Cumulative GPA
                      </p>
                      <p className="font-display-sans text-2xl font-extrabold text-[var(--accent-amber)]">
                        {edu.cgpa}
                      </p>
                    </div>
                    <div className="px-4 py-3 rounded-xl border border-sky-500/30 bg-sky-500/10">
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Graduation
                      </p>
                      <p className="font-display-sans text-2xl font-extrabold text-[var(--accent-cyan)]">
                        {edu.expectedGraduation}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-display-sans text-xl sm:text-2xl font-bold text-[var(--text-main)] mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[var(--accent-cyan)]">
                    {edu.institution}
                  </p>
                  <p className="font-mono-code text-xs text-[var(--text-muted)] mb-5">
                    {edu.affiliation}
                  </p>

                  <ul className="space-y-2.5 border-l-2 border-[var(--accent-emerald)] pl-4" role="list">
                    {edu.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Core CS Coursework Matrix */}
                <div className="lg:col-span-5 min-w-0">
                  <p className="font-mono-code text-[11px] uppercase tracking-widest text-[var(--accent-cyan)] mb-4">
                    Core CS Coursework
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {edu.coursework.map((course, idx) => (
                      <div
                        key={course}
                        className="px-4 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-xs sm:text-sm font-medium text-[var(--text-main)] flex items-center justify-between gap-3"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] flex-shrink-0" />
                          <span className="truncate">{course}</span>
                        </span>
                        <span className="font-mono-code text-[10px] text-[var(--text-muted)] flex-shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
