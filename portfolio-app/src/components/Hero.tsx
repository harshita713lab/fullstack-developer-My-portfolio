import profilePhoto from '../assets/profile.jpeg';
import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Hero() {
  const { profile } = portfolioData;

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="section-tone-a hero-ambient pt-20 pb-8 lg:h-screen lg:min-h-[600px] lg:max-h-[780px] flex items-center"
    >
      <ParticleCanvas variant="hero" />

      <div className="editorial-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Identity Stack */}
          <div className="lg:col-span-7 hero-text-shield animate-fade-slide">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-xs font-medium text-[var(--accent-cyan)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] animate-pulse" />
              {profile.availabilityBadge}
            </div>

            {/* Eyebrow */}
            <p className="font-mono-code text-[11px] tracking-[0.22em] uppercase text-[var(--accent-cyan)] mb-2">
              HELLO, I&apos;M
            </p>

            {/* Luxury Serif + Geometric Sans Name Lockup */}
            <h1 className="mb-3.5">
              <span className="block font-serif-editorial text-4xl sm:text-5xl xl:text-[4rem] font-bold tracking-[-0.025em] leading-[0.94] text-[var(--text-main)]">
                {profile.firstName}
              </span>
              <span className="mt-2 flex items-center gap-3">
                <span className="inline-block w-10 h-[3px] rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-indigo)]" />
                <span className="font-display-sans text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-[var(--text-main)]">
                  {profile.lastName}
                </span>
              </span>
            </h1>

            {/* Role Subtitle */}
            <h2 className="font-display-sans text-base sm:text-lg font-semibold text-[var(--text-secondary)] mb-2.5">
              {profile.headline}
            </h2>

            {/* Hiring-Engineer Pitch */}
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl mb-5">
              {profile.bio}
            </p>

            {/* CTAs + Social Icons */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button type="button" onClick={scrollToProjects} className="btn-hero-cool cursor-pointer">
                View Projects ↓
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-editorial"
              >
                <svg className="w-4 h-4 text-[var(--accent-cyan)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Resume
              </a>

              <div className="flex items-center gap-2 ml-0 sm:ml-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="icon-box-editorial"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="icon-box-editorial"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-box-editorial">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="icon-box-editorial"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Compact Proof Strip for Hiring Engineers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl">
              <div className="card-tone-a rounded-xl px-3 py-2">
                <p className="font-display-sans text-base font-extrabold text-[var(--accent-cyan)]">
                  3
                </p>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Internships
                </p>
              </div>
              <div className="card-tone-a rounded-xl px-3 py-2">
                <p className="font-display-sans text-base font-extrabold text-[var(--accent-indigo)]">
                  2+ Repos
                </p>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Open Source PRs
                </p>
              </div>
              <div className="card-tone-a rounded-xl px-3 py-2">
                <p className="font-display-sans text-base font-extrabold text-[var(--accent-amber)]">
                  NASA
                </p>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Space Apps '26
                </p>
              </div>
              <div className="card-tone-a rounded-xl px-3 py-2">
                <p className="font-display-sans text-base font-extrabold text-[var(--accent-emerald)]">
                  7.79
                </p>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  B.Tech CSE CGPA
                </p>
              </div>
            </div>
          </div>

          {/* Right Static Portrait Stage (No Edit Controls) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center animate-fade-slide">
            <div className="portrait-rim-glow w-full max-w-[300px] xl:max-w-[325px]">
              <div className="relative rounded-3xl overflow-hidden border border-[var(--border-strong)] bg-[var(--card-tone-a)] p-2 shadow-xl">
                <img
                  src={profilePhoto}
                  alt={`${profile.fullName} — Full-Stack Software Engineer`}
                  className="w-full h-[310px] sm:h-[340px] lg:h-[370px] object-cover object-top rounded-2xl"
                />
                <div className="mt-2 px-2 py-1 flex items-center justify-between text-[11px]">
                  <span className="font-mono-code text-[var(--text-muted)]">B.Tech CSE &apos;28</span>
                  <span className="inline-flex items-center gap-1.5 font-mono-code text-[var(--accent-emerald)] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]" />
                    Remote Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
