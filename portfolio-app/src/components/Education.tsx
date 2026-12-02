import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Education() {
  const { education } = portfolioData;
  if (education.length === 0) return null;

  return (
    <section id="education" className="section-tone-a py-18 sm:py-22">
      <ParticleCanvas variant="hexagons" />

      <div className="editorial-container relative z-10">
        <div className="mb-10">
          <p className="section-eyebrow mb-3">06 // Academic Foundation</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Computer Science <span className="font-serif-editorial gradient-cool-warm">Education</span>
          </h2>
          <div className="heading-accent-bar" />
        </div>

        <div className="space-y-6">
          {education.map((edu) => (
            <article key={edu.institution} className="card-tone-a editorial-card rounded-2xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Degree Details */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-sky-500/30 bg-sky-500/10 text-[var(--accent-cyan)]">
                      Expected Graduation: {edu.expectedGraduation}
                    </span>
                    <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)] font-semibold">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <h3 className="font-display-sans text-xl sm:text-2xl font-bold text-[var(--text-main)] mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[var(--accent-cyan)]">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mb-5">{edu.affiliation}</p>

                  <ul className="space-y-2" role="list">
                    {edu.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Relevant Coursework */}
                <div className="lg:col-span-5">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Core CS Coursework
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {edu.coursework.map((course) => (
                      <div
                        key={course}
                        className="px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-xs font-medium text-[var(--text-secondary)] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] flex-shrink-0" />
                        <span>{course}</span>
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
