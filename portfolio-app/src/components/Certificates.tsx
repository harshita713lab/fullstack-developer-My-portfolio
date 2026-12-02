import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import type { Certificate, CertificateCategory } from '../types/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

const CATEGORIES: Array<'All' | CertificateCategory> = [
  'All',
  'Internships & Tech',
  'Hackathons & Research',
  'Competitions & Courses',
];

export function Certificates() {
  const { certificates } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCert && dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  if (certificates.length === 0) return null;

  const filtered =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setSelectedCert(null);
  };

  return (
    <section id="certificates" className="section-tone-b py-20 sm:py-24">
      <ParticleCanvas variant="orbits" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-eyebrow-warm mb-3">04 // Verified Credentials</p>
            <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.65rem] mb-4">
              Certifications &amp; <span className="font-serif-editorial gradient-cool-warm">Achievements</span>
            </h2>
            <div className="heading-accent-bar mb-4" />
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              {certificates.length} verified certificates across internships, NASA Space Apps, research presentations, analytics, and national competitions. Click any card to inspect the certificate.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates by category">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? certificates.length
                  : certificates.filter((c) => c.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`font-mono-code text-[11px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent-cyan)] bg-sky-400/15 text-[var(--accent-cyan)] font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert) => (
            <article
              key={`${cert.credentialId}-${cert.title}`}
              onClick={() => setSelectedCert(cert)}
              className="card-tone-b editorial-card rounded-2xl p-5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Preview Thumbnail / PDF Banner */}
                <div className="relative h-36 rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] mb-4">
                  {cert.fileType === 'image' ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-amber-500/10">
                      <div className="w-11 h-11 rounded-xl border border-amber-500/35 bg-amber-500/10 flex items-center justify-center text-[var(--accent-amber)] mb-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        PDF Certificate
                      </span>
                    </div>
                  )}

                  <span className="absolute top-2.5 right-2.5 font-mono-code text-[10px] px-2 py-0.5 rounded-md bg-slate-950/75 text-white backdrop-blur-sm">
                    {cert.issueDate}
                  </span>
                </div>

                {/* Category */}
                <span className="inline-block font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-[var(--accent-amber)] mb-2.5">
                  {cert.category}
                </span>

                <h3 className="font-display-sans text-base font-bold text-[var(--text-main)] mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mb-4">{cert.issuer}</p>
              </div>

              <div className="pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-[11px] text-[var(--text-muted)] truncate max-w-[11rem]">
                  ID: {cert.credentialId}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                    className="font-mono-code text-xs font-semibold text-[var(--accent-cyan)] hover:underline cursor-pointer"
                  >
                    Preview
                  </button>
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono-code text-xs text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                  >
                    Open ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-dialog-title"
        onClose={handleClose}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(94vw,56rem)] max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-tone-a)] p-0 text-[var(--text-main)] shadow-2xl"
      >
        {selectedCert && (
          <div className="p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-amber)] mb-1">
                  {selectedCert.category} · {selectedCert.issueDate}
                </p>
                <h1 id="certificate-dialog-title" className="font-display-sans text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                  {selectedCert.title}
                </h1>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {selectedCert.issuer} · <span className="font-mono-code">ID: {selectedCert.credentialId}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-cool text-xs px-3.5 py-2"
                >
                  Open File ↗
                </a>
                <button
                  type="button"
                  autoFocus
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close certificate preview"
                  className="btn-outline-editorial text-xs px-3.5 py-2 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
              {selectedCert.fileType === 'image' ? (
                <img
                  src={selectedCert.fileUrl}
                  alt={selectedCert.title}
                  className="w-full max-h-[68vh] object-contain mx-auto"
                />
              ) : (
                <iframe
                  src={selectedCert.fileUrl}
                  title={selectedCert.title}
                  className="w-full h-[68vh] border-0"
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
