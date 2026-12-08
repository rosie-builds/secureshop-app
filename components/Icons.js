const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconSearch({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="11" cy="11" r="6.6" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

export function IconCart({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M3 4h2.1l1.5 9.4a2 2 0 0 0 2 1.7h8.2a2 2 0 0 0 2-1.6L20.2 7H6" />
      <circle cx="9.4" cy="19.4" r="1.5" />
      <circle cx="17.6" cy="19.4" r="1.5" />
    </svg>
  );
}

export function IconHeart({ className = "", filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...base}
      fill={filled ? "currentColor" : "none"}
    >
      <path d="M12 20.2s-7.6-4.6-7.6-9.6a4.3 4.3 0 0 1 7.6-2.7 4.3 4.3 0 0 1 7.6 2.7c0 5-7.6 9.6-7.6 9.6Z" />
    </svg>
  );
}

export function IconStar({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 3.6l2.55 5.2 5.73.83-4.15 4.04.98 5.7L12 16.68l-5.11 2.69.98-5.7L3.72 9.63l5.73-.83L12 3.6Z" />
    </svg>
  );
}

export function IconArrow({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.2}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconHome({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6.2 9.6V19a1.2 1.2 0 0 0 1.2 1.2h9.2a1.2 1.2 0 0 0 1.2-1.2V9.6" />
      <path d="M10.4 20v-4.4h3.2V20" />
    </svg>
  );
}

export function IconGrid({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <rect x="4" y="4" width="6.4" height="6.4" rx="1.6" />
      <rect x="13.6" y="4" width="6.4" height="6.4" rx="1.6" />
      <rect x="4" y="13.6" width="6.4" height="6.4" rx="1.6" />
      <rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.6" />
    </svg>
  );
}

export function IconUser({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="12" cy="8.4" r="3.7" />
      <path d="M5 20c.6-3.6 3.5-5.6 7-5.6s6.4 2 7 5.6" />
    </svg>
  );
}

export function IconShieldCheck({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
      <path d="M12 3 20 6v6c0 4.6-3.4 8.2-8 10-4.6-1.8-8-5.4-8-10V6l8-3Z" />
      <path d="m8.4 12 2.6 2.6 4.6-5" />
    </svg>
  );
}

export function IconClose({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.2}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconWifi({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
      <path d="M4.5 9.2a11 11 0 0 1 15 0" />
      <path d="M7.4 12.4a7 7 0 0 1 9.2 0" />
      <path d="M10.2 15.6a3 3 0 0 1 3.6 0" />
      <circle cx="12" cy="18.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconBack({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.1}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </svg>
  );
}

export function IconChevron({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.1}>
      <path d="M9.5 5.5 16 12l-6.5 6.5" />
    </svg>
  );
}

export function IconTrash({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M4.5 7h15" />
      <path d="M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7" />
      <path d="M6.5 7l.8 11.4A1.6 1.6 0 0 0 8.9 20h6.2a1.6 1.6 0 0 0 1.6-1.6L17.5 7" />
    </svg>
  );
}

export function IconPlus({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.2}>
      <path d="M12 5.5v13M5.5 12h13" />
    </svg>
  );
}

export function IconMinus({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={2.2}>
      <path d="M5.5 12h13" />
    </svg>
  );
}

export function IconBox({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M12 3.5 20 7.6v8.8L12 20.5 4 16.4V7.6L12 3.5Z" />
      <path d="M4 7.6 12 11.7l8-4.1M12 11.7v8.8" />
    </svg>
  );
}

export function IconPin({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M12 21s6.4-5.6 6.4-10.3A6.4 6.4 0 0 0 5.6 10.7C5.6 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </svg>
  );
}

export function IconCard({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="M3 10h18" />
      <path d="M6.6 14.4h3.2" />
    </svg>
  );
}

export function IconBell({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M6.6 10.4a5.4 5.4 0 0 1 10.8 0c0 4 1.6 5.6 1.6 5.6H5s1.6-1.6 1.6-5.6Z" />
      <path d="M10.2 19a2 2 0 0 0 3.6 0" />
    </svg>
  );
}

export function IconSettings({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M19.2 14.2a1.5 1.5 0 0 0 .3 1.6l.1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.5 1.5 0 0 0-2.5 1v.3a1.8 1.8 0 1 1-3.6 0v-.2a1.5 1.5 0 0 0-2.5-1l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.5 1.5 0 0 0-1-2.5H4a1.8 1.8 0 1 1 0-3.6h.2a1.5 1.5 0 0 0 1-2.5l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.5 1.5 0 0 0 2.5-1V4a1.8 1.8 0 1 1 3.6 0v.2a1.5 1.5 0 0 0 2.5 1l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.5 1.5 0 0 0 1 2.5h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.5 1.5 0 0 0-1 .9Z" />
    </svg>
  );
}

export function IconHelp({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6" />
      <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLogout({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M14.5 4.5H7.4A1.4 1.4 0 0 0 6 5.9v12.2a1.4 1.4 0 0 0 1.4 1.4h7.1" />
      <path d="M13.6 12h6.4M17 8.8 20.2 12 17 15.2" />
    </svg>
  );
}

export function IconCheckCircle({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m8.3 12.2 2.6 2.6 4.9-5.4" />
    </svg>
  );
}

export function IconTruck({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M3 7.5h9.5v9H3z" />
      <path d="M12.5 11h4l3 3v2.5h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="16.6" cy="18" r="1.6" />
    </svg>
  );
}
