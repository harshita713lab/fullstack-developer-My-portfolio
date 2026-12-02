import { portfolioData } from '../data/portfolio';

export function DossierBar() {
  const { education, profile } = portfolioData;
  const primaryEdu = education[0];

  return (
    <section aria-label="Academic and resume dossier" className="section-tone-b py-4">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-md border border-amber-500/35 bg-amber-500/10 text-[var(--accent-amber)] font-semibold">
              Dossier
            </span>
            {primaryEdu && (
              <span className="text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)] font-semibold">{primaryEdu.degree}</strong>
                {' · '}
                {primaryEdu.institution} ({primaryEdu.affiliation})
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {primaryEdu && (
              <span className="font-mono-code text-[var(--text-muted)]">
                Class of {primaryEdu.expectedGraduation} · CGPA{' '}
                <strong className="text-[var(--accent-cyan)]">{primaryEdu.cgpa}</strong>
              </span>
            )}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-[var(--accent-cyan)] hover:underline inline-flex items-center gap-1"
            >
              Resume PDF ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
