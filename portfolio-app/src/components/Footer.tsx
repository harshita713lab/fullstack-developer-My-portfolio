import { portfolioData } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-tone-a border-t border-[var(--border-hairline)] py-8">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p className="font-mono-code">
            © {currentYear} {portfolioData.profile.firstName} {portfolioData.profile.lastName}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-4 font-mono-code">
            <span>{portfolioData.profile.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
