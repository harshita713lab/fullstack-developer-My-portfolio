import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

type EffectiveTheme = 'light' | 'dark';

function getSystemTheme(): EffectiveTheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getCurrentEffectiveTheme(): EffectiveTheme {
  const metaContent = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
  if (metaContent === 'dark') return 'dark';
  if (metaContent === 'light') return 'light';
  return getSystemTheme();
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [effectiveTheme, setEffectiveTheme] = useState<EffectiveTheme>(() => getCurrentEffectiveTheme());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = () => setEffectiveTheme(getCurrentEffectiveTheme());

    mq.addEventListener('change', syncTheme);
    window.addEventListener('storage', (e) => {
      if (e.key === 'color-scheme') {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) {
          meta.setAttribute('content', e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark');
        }
        syncTheme();
      }
    });

    return () => {
      mq.removeEventListener('change', syncTheme);
    };
  }, []);

  const toggleTheme = () => {
    const current = getCurrentEffectiveTheme();
    const target: EffectiveTheme = current === 'dark' ? 'light' : 'dark';
    const system = getSystemTheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        meta?.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        meta?.setAttribute('content', target);
      }
    } catch {
      meta?.setAttribute('content', target);
    }

    setEffectiveTheme(target);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 navbar-glass">
      <nav className="editorial-container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          {/* Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display-sans text-lg font-extrabold tracking-tight text-[var(--text-main)]"
          >
            Harshita<span className="text-[var(--accent-cyan)]">.</span>
          </a>

          {/* Centered Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5">
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--text-main)] hover:border-[var(--accent-cyan)] transition-colors"
            >
              Resume
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={effectiveTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={effectiveTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-colors cursor-pointer"
            >
              {effectiveTheme === 'dark' ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-[var(--border-hairline)]">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--surface-subtle)]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={portfolioData.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-cool text-sm mt-2"
              >
                View Resume
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
