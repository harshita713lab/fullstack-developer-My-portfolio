import { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { profile, education, experiences, projects, skills, certificates } = portfolioData;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadHtmlResume = () => {
    const edu = education[0];
    const internships = experiences.filter((e) => e.category === 'internship');
    const osAndResearch = experiences.filter(
      (e) => e.category === 'open_source' || e.category === 'research'
    );

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${profile.fullName} - Resume</title>
<style>
  body { font-family: Inter, Segoe UI, Arial, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.48; font-size: 13px; }
  h1 { margin: 0 0 4px; font-size: 24px; letter-spacing: -0.02em; }
  .sub { color: #334155; font-size: 13px; margin-bottom: 8px; }
  .links { color: #0284c7; font-size: 12px; margin-bottom: 16px; }
  h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #0284c7; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; margin: 16px 0 8px; }
  .row { display: flex; justify-content: space-between; gap: 12px; font-weight: 700; }
  .muted { color: #475569; font-weight: 500; }
  ul { margin: 4px 0 10px 18px; padding: 0; }
  li { margin-bottom: 3px; }
</style>
</head>
<body>
  <h1>${profile.fullName}</h1>
  <div class="sub">${profile.headline} • ${profile.location}</div>
  <div class="links">${profile.email} • ${profile.githubUrl} • ${profile.linkedinUrl}</div>

  <h2>Education</h2>
  ${
    edu
      ? `<div class="row"><span>${edu.degree} — ${edu.institution} (${edu.affiliation})</span><span class="muted">Expected ${edu.expectedGraduation} | CGPA: ${edu.cgpa}</span></div>
         <div><strong>Coursework:</strong> ${edu.coursework.join(', ')}</div>`
      : ''
  }

  <h2>Experience</h2>
  ${internships
    .map(
      (exp) => `<div class="row"><span>${exp.role} — ${exp.organization}</span><span class="muted">${exp.period}</span></div>
      <ul>${exp.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
    )
    .join('')}

  <h2>Key Engineering Projects</h2>
  ${projects
    .map(
      (p) => `<div class="row"><span>${p.title}</span><span class="muted">${p.techStack.join(', ')}</span></div>
      <ul><li>${p.build}</li><li>${p.outcome}</li></ul>`
    )
    .join('')}

  <h2>Open Source & Research</h2>
  <ul>
    ${osAndResearch.map((o) => `<li><strong>${o.role} (${o.organization}):</strong> ${o.highlights.join(' ')}</li>`).join('')}
  </ul>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Languages:</strong> ${skills.languages.join(', ')}</li>
    <li><strong>Frontend:</strong> ${skills.frontend.join(', ')}</li>
    <li><strong>Backend & Databases:</strong> ${skills.backendAndDatabases.join(', ')}</li>
    <li><strong>Tools & Workflows:</strong> ${skills.toolsAndWorkflows.join(', ')}</li>
  </ul>

  <h2>Certifications</h2>
  <ul>
    ${certificates.map((c) => `<li>${c.title} — ${c.issuer} (${c.issueDate})</li>`).join('')}
  </ul>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Harshita_Rathore_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const internships = experiences.filter((e) => e.category === 'internship');
  const osAndResearch = experiences.filter(
    (e) => e.category === 'open_source' || e.category === 'research'
  );
  const edu = education[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(95vw,56rem)] max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-tone-a)] p-0 text-[var(--text-main)] shadow-2xl"
    >
      <div className="p-5 sm:p-7 space-y-5">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)] no-print">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-cyan)]">
              ATS-Ready Resume
            </p>
            <h1 id="resume-modal-title" className="font-display-sans text-xl font-bold text-[var(--text-main)]">
              {profile.fullName} — Resume
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {profile.resumeUrl ? (
              <>
                <a
                  href={profile.resumeUrl}
                  download="Harshita_Rathore_Resume.pdf"
                  className="btn-hero-cool text-xs px-4 py-2"
                >
                  Download PDF ↓
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-editorial text-xs px-3.5 py-2"
                >
                  Open Tab ↗
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="btn-hero-cool text-xs px-4 py-2 cursor-pointer"
                >
                  Save / Print PDF ↓
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtmlResume}
                  className="btn-outline-editorial text-xs px-3.5 py-2 cursor-pointer"
                >
                  Download HTML ↓
                </button>
              </>
            )}
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close resume preview"
              className="btn-outline-editorial text-xs px-3.5 py-2 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

        {/* Resume Body: Either embedded PDF or Clean Printable ATS Sheet */}
        {profile.resumeUrl ? (
          <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
            <iframe
              src={profile.resumeUrl}
              title={`${profile.fullName} Resume PDF`}
              className="w-full h-[65vh] sm:h-[72vh] border-0"
            />
          </div>
        ) : (
          <div
            id="printable-resume-sheet"
            className="rounded-xl border border-[var(--border-hairline)] bg-white text-slate-900 p-6 sm:p-8 space-y-5 shadow-inner text-xs sm:text-[13px] leading-relaxed"
          >
            {/* Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-display-sans text-2xl font-extrabold text-slate-950">
                  {profile.fullName}
                </h2>
                <p className="text-sm font-semibold text-sky-700">{profile.headline}</p>
              </div>
              <div className="text-left sm:text-right text-xs text-slate-600 space-y-0.5 font-mono-code">
                <p>{profile.email}</p>
                <p>github.com/harshita713lab · linkedin.com/in/harshita-rathore-cs</p>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                Engineering Summary
              </h3>
              <p className="text-slate-700">{profile.bio}</p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                Industry Experience
              </h3>
              <div className="space-y-3">
                {internships.map((exp) => (
                  <div key={`${exp.role}-${exp.organization}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-slate-900">
                        {exp.role} · <span className="text-sky-700">{exp.organization}</span>
                      </p>
                      <span className="font-mono-code text-[11px] text-slate-500">{exp.period}</span>
                    </div>
                    <ul className="list-disc pl-5 mt-1 space-y-0.5 text-slate-700">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                Selected Engineering Projects
              </h3>
              <div className="space-y-2.5">
                {projects.map((p) => (
                  <div key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-slate-900">{p.title}</p>
                      <span className="font-mono-code text-[11px] text-slate-500">
                        {p.techStack.join(' · ')}
                      </span>
                    </div>
                    <p className="text-slate-700 mt-0.5">
                      {p.build} {p.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Source & Research */}
            <div>
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                Open Source &amp; Published Research
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                {osAndResearch.map((item) => (
                  <li key={item.role}>
                    <strong>{item.role}</strong> ({item.organization}): {item.highlights.join(' ')}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills & Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                  Technical Skills
                </h3>
                <div className="space-y-1 text-slate-700">
                  <p>
                    <strong>Languages:</strong> {skills.languages.join(', ')}
                  </p>
                  <p>
                    <strong>Frontend:</strong> {skills.frontend.join(', ')}
                  </p>
                  <p>
                    <strong>Backend &amp; DB:</strong> {skills.backendAndDatabases.join(', ')}
                  </p>
                  <p>
                    <strong>Tools:</strong> {skills.toolsAndWorkflows.join(', ')}
                  </p>
                </div>
              </div>

              {edu && (
                <div>
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-sky-700 border-b border-slate-200 pb-1 mb-2">
                    Education
                  </h3>
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-700">{edu.institution}</p>
                  <p className="text-slate-600">{edu.affiliation}</p>
                  <p className="font-mono-code text-[11px] text-slate-700 mt-1">
                    Expected {edu.expectedGraduation} · CGPA: {edu.cgpa}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
