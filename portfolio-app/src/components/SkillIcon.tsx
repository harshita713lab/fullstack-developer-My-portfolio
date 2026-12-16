import type { ReactNode } from 'react';

interface SkillIconProps {
  name: string;
  className?: string;
}

const iconBadge = (bg: string, fg: string, label: string, className: string) => (
  <span
    className={`inline-flex items-center justify-center rounded font-mono-code font-bold leading-none select-none ${className}`}
    style={{ backgroundColor: bg, color: fg, fontSize: '9px' }}
    aria-hidden="true"
  >
    {label}
  </span>
);

export function SkillIcon({ name, className = 'w-4 h-4 shrink-0' }: SkillIconProps) {
  const key = name.trim().toLowerCase();

  const svgMap: Record<string, ReactNode> = {
    html5: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
        <path fill="#EF652A" d="M12 3.6v16.8l5.9-1.5L19.3 3.6H12z" />
        <path
          fill="#FFF"
          d="M12 10.6H8.6l-.2-2.4H12V6H6.2l.6 6.8H12v-2.2zm0 5.8l-2.8-.7-.2-2H6.8l.3 3.7 4.9 1.4v-2.4zm0-5.8v2.2h2.9l-.3 2.9-2.6.7v2.4l4.7-1.3.7-6.9H12zm0-4.6v2.2h5.5l.2-2.2H12z"
        />
      </svg>
    ),
    css3: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
        <path fill="#33A9DC" d="M12 3.6v16.8l5.9-1.5L19.3 3.6H12z" />
        <path
          fill="#FFF"
          d="M12 10.5H8.8l-.2-2.2H12V6H6.3l.2 2.2h2.7l.2 2.3H6.7l.2 2.2H12v-2.2zm0 5.9l-2.7-.7-.2-2H6.9l.3 3.7 4.8 1.4v-2.4zm0-5.9v2.2h2.8l-.3 3-2.5.7v2.4l4.7-1.3.7-7H12zm0-4.5v2.3h5.4l.2-2.3H12z"
        />
      </svg>
    ),
    javascript: iconBadge('#F7DF1E', '#0F172A', 'JS', className),
    typescript: iconBadge('#3178C6', '#FFFFFF', 'TS', className),
    java: (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 12h10v4a5 5 0 01-10 0v-4z"
          stroke="#EA580C"
          strokeWidth="1.8"
          fill="rgba(234,88,12,0.16)"
        />
        <path d="M15 13h2a2 2 0 010 4h-2" stroke="#EA580C" strokeWidth="1.8" />
        <path
          d="M8.5 8.5c0-1.3 1.8-1.8 1.2-3.5M11.8 8.5c0-1.3 1.8-1.8 1.2-3.5"
          stroke="#0284C7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M4 20.5h13" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    'c++': iconBadge('#00599C', '#FFFFFF', 'C+', className),
    sql: (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="rgba(14,165,233,0.22)" stroke="#0284C7" strokeWidth="1.8" />
        <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#0284C7" strokeWidth="1.8" />
        <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" stroke="#0284C7" strokeWidth="1.8" />
      </svg>
    ),
    react: (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#06B6D4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06B6D4" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06B6D4" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06B6D4" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </svg>
    ),
    'tailwind css': (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z"
        />
      </svg>
    ),
    'responsive ui': (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="14" height="11" rx="2" stroke="#6366F1" strokeWidth="1.8" />
        <rect x="14.5" y="9" width="7" height="10.5" rx="1.5" fill="rgba(99,102,241,0.18)" stroke="#6366F1" strokeWidth="1.8" />
        <path d="M6.5 19h5" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    accessibility: (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="#059669" strokeWidth="1.8" />
        <circle cx="12" cy="7.5" r="1.4" fill="#059669" />
        <path d="M7.5 10.5h9M12 10.5v4l-2.2 4M12 14.5l2.2 4" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'node.js': (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#5FA04E"
          d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2zm0 3.2L6.1 8.6v6.8L12 18.8l5.9-3.4V8.6L12 5.2z"
        />
        <circle cx="12" cy="12" r="2.6" fill="#5FA04E" />
      </svg>
    ),
    'express.js': iconBadge('#334155', '#F8FAFC', 'ex', className),
    mongodb: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#10AA50" d="M12 2.5c3.4 4.2 5.2 7.8 5.2 11.4 0 3.2-2.1 5.6-4.7 6.5V22h-1v-1.6c-2.6-.9-4.7-3.3-4.7-6.5C6.8 10.3 8.6 6.7 12 2.5z" />
        <path fill="#B8C4C2" d="M12 4.4v16.1c.2 0 .4-.1.5-.1V4.9l-.5-.5z" />
      </svg>
    ),
    firebase: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#FFA000" d="M5.5 18.2L7.7 4.1c.1-.7 1-.9 1.4-.3l2.6 4.9 3.6-3.1c.5-.4 1.3-.1 1.4.5l1.8 12.1L12 21.8l-6.5-3.6z" />
        <path fill="#FFCA28" d="M5.5 18.2l6.5-10.3 6.5 10.3L12 21.8l-6.5-3.6z" />
      </svg>
    ),
    'rest apis': (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="2.5" stroke="#0EA5E9" strokeWidth="1.8" />
        <circle cx="18" cy="7" r="2.5" stroke="#10B981" strokeWidth="1.8" />
        <circle cx="18" cy="17" r="2.5" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M8.3 11l7.4-3.1M8.3 13l7.4 3.1" stroke="#64748B" strokeWidth="1.6" />
      </svg>
    ),
    git: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#F05032" d="M21.6 10.8L13.2 2.4a1.7 1.7 0 00-2.4 0L9 4.2l2.3 2.3a2 2 0 012.5 2.5l2.2 2.2a2 2 0 11-1.2 1.2l-2-2v5.4a2 2 0 11-1.6 0V9.9a2 2 0 01-1.1-2.6L7.8 5 2.4 10.4a1.7 1.7 0 000 2.4l8.4 8.4a1.7 1.7 0 002.4 0l8.4-8.4a1.7 1.7 0 000-2.4z" />
      </svg>
    ),
    github: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.6 3 8.6 7.2 10 .5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 015.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4.2-1.4 7.2-5.4 7.2-10C22.5 6.2 17.8 1.5 12 1.5z" />
      </svg>
    ),
    vite: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#646CFF" d="M21.5 4.2L12.5 20.5c-.2.4-.8.4-1 0L2.5 4.2c-.3-.5.1-1.1.7-1l8.8 1.6c.1 0 .2 0 .3 0l8.5-1.6c.6-.1 1 .5.7 1z" />
        <path fill="#FFCA28" d="M16.2 2.5L9.8 3.8c-.2 0-.3.2-.3.4l-.4 6.7c0 .2.2.4.4.3l1.8-.4c.2-.1.4.1.4.3l-.5 2.7c0 .2.2.4.4.3l1.1-.3c.2-.1.4.1.4.3l-.9 4.2c-.1.3.3.4.5.2l5.7-9.5c.2-.3-.1-.6-.4-.5l-2 .4c-.2 0-.4-.2-.3-.4l1.1-5.6c0-.3-.2-.5-.6-.4z" />
      </svg>
    ),
    figma: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#F24E1E" d="M8.5 2.5H12v6H8.5a3 3 0 110-6z" />
        <path fill="#FF7262" d="M12 2.5h3.5a3 3 0 110 6H12v-6z" />
        <path fill="#A259FF" d="M8.5 8.5H12v6H8.5a3 3 0 110-6z" />
        <path fill="#1ABCFE" d="M15.5 8.5a3 3 0 110 6 3 3 0 010-6z" />
        <path fill="#0ACF83" d="M8.5 14.5H12v3a3 3 0 11-3.5-3z" />
      </svg>
    ),
    ffmpeg: (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h6l-6 6h8l6-6h2l-6 6h6l-8 7H6l6-6H4l6-6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    remotion: (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" fill="rgba(14,165,233,0.16)" stroke="#0EA5E9" strokeWidth="1.8" />
        <path fill="#0EA5E9" d="M10 8.8l6 3.2-6 3.2V8.8z" />
      </svg>
    ),
    'ai-assisted development': (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"
          fill="rgba(245,158,11,0.22)"
          stroke="#F59E0B"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" fill="#38BDF8" />
      </svg>
    ),
  };

  if (svgMap[key]) {
    return <>{svgMap[key]}</>;
  }

  // Crisp fallback badge with initials
  const initials = name
    .split(/[\s/+.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return iconBadge('rgba(56,189,248,0.18)', 'var(--accent-cyan)', initials || '•', className);
}
