import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import type { Certificate } from '../types/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

export function Certificates() {
  const { certificates } = portfolioData;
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

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setSelectedCert(null);
  };

  return (
    <section id="certificates" className="section-tone-b py-18 sm:py-22">
      <ParticleCanvas variant="orbits" />

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <p className="section-eyebrow-warm mb-3">05 // Verified Credentials</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Software &amp; Engineering <span className="font-serif-editorial gradient-cool-warm">Certificates</span>
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Curated credentials demonstrating software engineering internships, NASA Space Apps participation, peer-reviewed research, and analytics mastery. Click any certificate to inspect it directly.
          </p>
        </div>

        {/* Every image and document in the certificates asset folder */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <article
              key={`${cert.credentialId}-${cert.title}`}
              onClick={() => setSelectedCert(cert)}
              className="card-tone-b editorial-card rounded-2xl p-5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] mb-4">
                  {cert.fileType === 'image' ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-amber-500/10">
                      <div className="w-11 h-11 rounded-xl border border-amber-500/35 bg-amber-500/10 flex items-center justify-center text-[var(--accent-amber)] mb-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Verified PDF Credential
                      </span>
                    </div>
                  )}

                  <span className="absolute top-2.5 right-2.5 font-mono-code text-[10px] px-2 py-0.5 rounded-md bg-slate-950/75 text-white backdrop-blur-sm">
                    {cert.issueDate}
                  </span>
                </div>

                <span className="inline-block font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-[var(--accent-amber)] mb-2.5">
                  {cert.impactTag}
                </span>

                <h3 className="font-display-sans text-base font-bold text-[var(--text-main)] mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mb-4">{cert.issuer}</p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-4">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-[11px] text-[var(--text-muted)] truncate max-w-[10.5rem]">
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
                  {selectedCert.impactTag} · {selectedCert.issueDate}
                </p>
                <h1 id="certificate-dialog-title" className="font-display-sans text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                  {selectedCert.title}
                </h1>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {selectedCert.issuer} · <span className="font-mono-code">ID: {selectedCert.credentialId}</span>
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] mt-3 max-w-3xl">
                  {selectedCert.description}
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
