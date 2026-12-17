import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import type { Certificate } from '../types/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Certificates() {
  const { certificates } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalCert, setModalCert] = useState<Certificate | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalCert && !dialog.open) {
      dialog.showModal();
    } else if (!modalCert && dialog.open) {
      dialog.close();
    }
  }, [modalCert]);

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

  const activeCert = certificates[activeIndex] ?? certificates[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setModalCert(null);
  };

  return (
    <section id="certificates" className="section-tone-b py-16 sm:py-22">
      <ParticleCanvas variant="orbits" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-eyebrow-warm mb-3">05 // Verified Credentials</p>
            <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
              Interactive <span className="font-serif-editorial gradient-cool-warm">Certificate</span> Vault
            </h2>
            <div className="heading-accent-bar mb-4" />
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              All {certificates.length} verified certificates loaded directly from assets. Select any credential to inspect the full certificate and skill breakdown side-by-side.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end flex-shrink-0">
            <span className="font-mono-code text-xs text-[var(--text-muted)] mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous certificate"
              className="btn-outline-editorial px-3 py-1.5 text-xs cursor-pointer"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next certificate"
              className="btn-outline-editorial px-3 py-1.5 text-xs cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Split-Screen Interactive Certificate Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Complete Credential Selector List (Every Asset Certificate + 2-3 Line Description) */}
          <div className="lg:col-span-5 order-2 lg:order-1 min-w-0">
            <div
              role="listbox"
              aria-label="Verified certificates"
              className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-strong)] lg:max-h-[42rem] lg:overflow-y-auto lg:pr-2"
            >
              {certificates.map((cert, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`${cert.credentialId}-${cert.title}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-4 px-3.5 transition-all cursor-pointer border-l-2 ${
                      isActive
                        ? 'border-l-[var(--accent-amber)] bg-[var(--surface-elevated)]'
                        : 'border-l-transparent hover:bg-[var(--surface-subtle)] hover:border-l-[var(--accent-cyan)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                          isActive
                            ? 'border-amber-500/40 bg-amber-500/15 text-[var(--accent-amber)] font-semibold'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                        }`}
                      >
                        {cert.impactTag}
                      </span>
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h3
                      className={`font-display-sans text-sm sm:text-base font-bold leading-snug mb-1 ${
                        isActive ? 'text-[var(--text-main)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {cert.title}
                    </h3>

                    <p className="font-mono-code text-[11px] text-[var(--accent-cyan)] mb-2">
                      {cert.issuer}
                    </p>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2.5">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-code text-[10px] px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-tone-a)] text-[var(--text-muted)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Live Interactive Preview Stage */}
          <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-24 min-w-0">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--card-tone-a)] p-4 sm:p-6 shadow-xl backdrop-blur-md">
              {/* Stage Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-hairline)]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded border border-amber-500/35 bg-amber-500/12 text-[var(--accent-amber)] font-semibold">
                      {activeCert.impactTag}
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      Issued {activeCert.issueDate}
                    </span>
                  </div>
                  <h3 className="font-display-sans text-lg sm:text-xl font-bold text-[var(--text-main)] leading-snug">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                    {activeCert.issuer} · <span className="font-mono-code text-xs text-[var(--text-muted)]">ID: {activeCert.credentialId}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setModalCert(activeCert)}
                    className="btn-hero-cool text-xs px-3.5 py-2 cursor-pointer"
                  >
                    Expand View ⤢
                  </button>
                  <a
                    href={activeCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-editorial text-xs px-3.5 py-2"
                  >
                    Open File ↗
                  </a>
                </div>
              </div>

              {/* Certificate Media Stage */}
              <div
                onClick={() => setModalCert(activeCert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalCert(activeCert);
                  }
                }}
                aria-label={`Inspect ${activeCert.title} in fullscreen`}
                className="relative rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] cursor-zoom-in group"
              >
                {activeCert.fileType === 'image' ? (
                  <img
                    src={activeCert.fileUrl}
                    alt={activeCert.title}
                    className="w-full h-[240px] sm:h-[340px] lg:h-[390px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                ) : (
                  <iframe
                    src={activeCert.fileUrl}
                    title={activeCert.title}
                    className="w-full h-[260px] sm:h-[360px] lg:h-[390px] border-0"
                  />
                )}
              </div>

              {/* Active Description & Skills Footer */}
              <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] space-y-3">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activeCert.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Verified Skills:
                  </span>
                  {activeCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border border-sky-500/25 bg-sky-500/10 text-[var(--accent-cyan)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Preview Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-dialog-title"
        onClose={handleClose}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[min(94vw,58rem)] max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-tone-a)] p-0 text-[var(--text-main)] shadow-2xl"
      >
        {modalCert && (
          <div className="p-4 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-amber)] mb-1">
                  {modalCert.impactTag} · {modalCert.issueDate}
                </p>
                <h1 id="certificate-dialog-title" className="font-display-sans text-lg sm:text-2xl font-bold text-[var(--text-main)]">
                  {modalCert.title}
                </h1>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {modalCert.issuer} · <span className="font-mono-code">ID: {modalCert.credentialId}</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] mt-2.5 max-w-3xl">
                  {modalCert.description}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={modalCert.fileUrl}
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
              {modalCert.fileType === 'image' ? (
                <img
                  src={modalCert.fileUrl}
                  alt={modalCert.title}
                  className="w-full max-h-[68vh] object-contain mx-auto"
                />
              ) : (
                <iframe
                  src={modalCert.fileUrl}
                  title={modalCert.title}
                  className="w-full h-[65vh] sm:h-[68vh] border-0"
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
