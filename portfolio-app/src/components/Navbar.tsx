import { useEffect, useState } from 'react';

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#internships', label: 'Experience' },
  { href: '#opensource', label: 'Open Source' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Hire Me' },
];

type EffectiveTheme = 'light' | 'dark';

function getCurrentEffectiveTheme(): EffectiveTheme {
  const metaContent = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
  return metaContent === 'dark' ? 'dark' : 'light';
}

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [effectiveTheme, setEffectiveTheme] = useState<EffectiveTheme>(() => getCurrentEffectiveTheme());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const next = e.newValue === 'dark' ? 'dark' : 'light';
        document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', next);
        setEffectiveTheme(next);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const next: EffectiveTheme = getCurrentEffectiveTheme() === 'dark' ? 'light' : 'dark';
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', next);
    try {
      localStorage.setItem('color-scheme', next);
    } catch {
      // Ignore storage errors
    }
    setEffectiveTheme(next);
  };

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        scrolled || mobileMenuOpen ? 'navbar-glass shadow-sm' : 'navbar-transparent'
      }`}
    >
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
          <div className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-xs xl:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--text-main)] hover:border-[var(--accent-cyan)] transition-colors backdrop-blur-sm cursor-pointer"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={effectiveTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={effectiveTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-colors cursor-pointer backdrop-blur-sm"
            >
              {effectiveTheme === 'dark' ? (
                <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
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
          <div id="mobile-menu" className="lg:hidden py-4 border-t border-[var(--border-hairline)]">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--surface-subtle)]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="btn-hero-cool text-sm mt-2 cursor-pointer"
              >
                Resume
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
