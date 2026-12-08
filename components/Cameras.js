/* Hero stage: podium + phone mockup drawn in SVG. Product photography lives in /public/images. */
export function HeroScene({ className = "" }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 220 210" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="heroGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#57e389" stopOpacity="0.38" />
            <stop offset="1" stopColor="#57e389" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="podiumGrad" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor="#4ad493" />
            <stop offset="0.55" stopColor="#27a86c" />
            <stop offset="1" stopColor="#0d5a3a" />
          </linearGradient>
          <linearGradient id="screenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe4f6" />
            <stop offset="0.55" stopColor="#dff1ea" />
            <stop offset="1" stopColor="#eef8f2" />
          </linearGradient>
          <linearGradient id="houseWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d5e2dc" />
          </linearGradient>
        </defs>

        <ellipse cx="120" cy="150" rx="100" ry="58" fill="url(#heroGlow)" />
        <ellipse cx="118" cy="178" rx="94" ry="25" fill="url(#podiumGrad)" />
        <ellipse cx="118" cy="172" rx="94" ry="25" fill="#33c085" opacity="0.5" />

        <g transform="translate(124 20) rotate(8)">
          <rect width="74" height="146" rx="13" fill="#e8eef2" />
          <rect x="2.6" y="2.6" width="68.8" height="140.8" rx="10.6" fill="#0c1a24" />
          <rect x="5" y="5" width="64" height="136" rx="8.6" fill="url(#screenSky)" />
          <rect x="29" y="8.5" width="16" height="2.6" rx="1.3" fill="#0c1a24" opacity="0.55" />
          <polygon points="37,42 13,62 61,62" fill="#7c5c4b" />
          <rect x="17" y="60.5" width="40" height="36" fill="url(#houseWall)" />
          <rect x="31" y="76" width="12" height="20.5" rx="1.4" fill="#a9bfb6" />
          <rect x="21" y="66" width="7.5" height="7.5" rx="1" fill="#8fc7dd" />
          <rect x="45.5" y="66" width="7.5" height="7.5" rx="1" fill="#8fc7dd" />
          <rect x="5" y="95" width="64" height="24" fill="#cfe6d8" />
          <circle cx="16" cy="96" r="7.5" fill="#5cb883" />
          <circle cx="25" cy="99" r="5.5" fill="#6cc78f" />
          <circle cx="58" cy="96" r="7" fill="#5cb883" />
          <rect x="9" y="104" width="56" height="30" rx="9" fill="#ffffff" opacity="0.82" />
          <rect x="14" y="110" width="9" height="9" rx="3" fill="#3fbf7f" opacity="0.85" />
          <rect x="27" y="110" width="9" height="9" rx="3" fill="#3fbf7f" opacity="0.5" />
          <rect x="40" y="110" width="9" height="9" rx="3" fill="#3fbf7f" opacity="0.5" />
          <rect x="53" y="110" width="9" height="9" rx="3" fill="#3fbf7f" opacity="0.5" />
          <rect x="14" y="124" width="48" height="3.4" rx="1.7" fill="#0f5138" opacity="0.25" />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/ezviz-h6c.png"
        alt="EZVIZ pan and tilt security camera"
        className="absolute bottom-[26px] left-[-2px] w-[94px] drop-shadow-[0_14px_16px_rgba(3,22,15,0.45)]"
      />
    </div>
  );
}
