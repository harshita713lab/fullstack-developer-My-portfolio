import { useRef, useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolio';
import { ParticleCanvas } from './ParticleCanvas';

type FormFields = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

function validateField(field: keyof FormFields, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Please enter a message.';
    if (trimmed.length < 10) return 'Message should be at least 10 characters.';
  }
  return undefined;
}

export function Contact() {
  const { profile } = portfolioData;
  const [formData, setFormData] = useState<FormFields>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleBlur = (field: keyof FormFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  };

  const handleChange = (field: keyof FormFields, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setStatus('submitting');
    await new Promise((resolve) => setTimeout(resolve, 750));

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTouched({});
    setErrors({});
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="section-tone-b py-16 sm:py-22">
      <ParticleCanvas variant="orbits" />

      <div className="editorial-container relative z-10">
        {/* Full-Width Section Header */}
        <div className="mb-10">
          <p className="section-eyebrow-warm mb-3">07 // Get In Touch</p>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-[2.55rem] mb-4">
            Ready to <span className="font-serif-editorial gradient-cool-warm">Ship</span> With Your Team
          </h2>
          <div className="heading-accent-bar mb-4" />
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Looking for a Software Engineering Intern or Full-Stack Developer who writes clean TypeScript, ships fast, and contributes upstream? Let&apos;s connect.
          </p>
        </div>

        {/* Equal 50/50 Full-Width & Equal-Height Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Direct Channels Panel (Equal Height) */}
          <div className="card-tone-a rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full min-w-0">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <h3 className="font-display-sans text-xl font-bold text-[var(--text-main)]">
                  Direct Channels
                </h3>
                <span className="font-mono-code text-xs px-2.5 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-[var(--accent-emerald)]">
                  Open to Roles
                </span>
              </div>

              <div className="space-y-3.5">
                {/* Email Card with Copy */}
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 text-[var(--accent-cyan)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-main)]">Email</p>
                      <a href={`mailto:${profile.email}`} className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-cyan)] truncate block">
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="font-mono-code text-xs px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer flex-shrink-0"
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                {/* LinkedIn & GitHub Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-indigo-500/40 p-4 flex items-center gap-3 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-400/10 border border-indigo-400/25 text-[var(--accent-indigo)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-main)]">LinkedIn</p>
                      <p className="font-mono-code text-[11px] text-[var(--text-muted)]">Connect ↗</p>
                    </div>
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-amber-500/40 p-4 flex items-center gap-3 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[var(--accent-amber)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-main)]">GitHub</p>
                      <p className="font-mono-code text-[11px] text-[var(--text-muted)]">Repositories ↗</p>
                    </div>
                  </a>
                </div>

                {/* WhatsApp Direct */}
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-emerald-500/40 p-4 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[var(--accent-emerald)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-main)]">WhatsApp Direct</p>
                      <p className="text-xs text-[var(--text-muted)]">Quick chat for opportunities</p>
                    </div>
                  </div>
                  <span className="font-mono-code text-xs text-[var(--accent-emerald)] flex-shrink-0">Chat ↗</span>
                </a>
              </div>
            </div>

            {/* Bottom Summary Footer to Balance Height */}
            <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-mono-code">
              <span>{profile.location}</span>
              <span className="text-[var(--accent-amber)]">Typical reply: &lt; 24h</span>
            </div>
          </div>

          {/* Right Column: Direct Inbox Form (Equal Width & Height) */}
          <div className="card-tone-a rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full min-w-0">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <h3 id="direct-inbox-title" className="font-display-sans text-xl font-bold text-[var(--text-main)]">
                  Send a Message
                </h3>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">Direct Inbox</span>
              </div>

              <div role="status" aria-live="polite">
                {status === 'success' && (
                  <div className="mb-5 p-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-[var(--accent-emerald)] text-sm">
                    Message received! I&apos;ll get back to you within 24–48 hours.
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" aria-labelledby="direct-inbox-title" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Your Name
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={touched.name && errors.name ? 'contact-name-err' : undefined}
                      placeholder="Recruiter / Team Lead"
                      disabled={status === 'submitting'}
                      className="editorial-input"
                    />
                    {touched.name && errors.name && (
                      <p id="contact-name-err" className="mt-1.5 text-xs text-[var(--accent-rose)]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Email Address
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={touched.email && errors.email ? 'contact-email-err' : undefined}
                      placeholder="name@company.com"
                      disabled={status === 'submitting'}
                      className="editorial-input"
                    />
                    {touched.email && errors.email && (
                      <p id="contact-email-err" className="mt-1.5 text-xs text-[var(--accent-rose)]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'contact-message-err' : undefined}
                    placeholder="Hi Harshita, we loved your FlameGuard and ShieldConnect projects and would like to connect..."
                    disabled={status === 'submitting'}
                    className="editorial-input resize-y"
                  />
                  {touched.message && errors.message && (
                    <p id="contact-message-err" className="mt-1.5 text-xs text-[var(--accent-rose)]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary-gradient w-full sm:w-auto cursor-pointer disabled:opacity-50"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message →'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
