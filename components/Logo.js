export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 52" className="h-[38px] w-[36px] drop-shadow-[0_6px_10px_rgba(8,46,32,0.22)]" aria-hidden="true">
        <defs>
          <linearGradient id="logoShield" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3ad07f" />
            <stop offset="1" stopColor="#0b5c38" />
          </linearGradient>
        </defs>
        <path d="M24 2 44 9v17c0 11-8.6 19.6-20 24C12.6 45.6 4 37 4 26V9L24 2Z" fill="url(#logoShield)" />
        <path d="M24 8 38.5 13v13c0 8.2-6.2 14.6-14.5 18-8.3-3.4-14.5-9.8-14.5-18V13L24 8Z" fill="#082e20" opacity="0.28" />
        <circle cx="24" cy="25" r="9.2" fill="#ffffff" />
        <circle cx="24" cy="25" r="5.2" fill="#082e20" />
        <circle cx="22.3" cy="23.3" r="1.7" fill="#ffffff" opacity="0.95" />
      </svg>
      <div className="leading-none">
        <p className="text-[19px] font-extrabold tracking-[-0.035em] text-forest-900">SecureShop</p>
        <p className="mt-[5px] text-[8.5px] font-semibold tracking-[0.01em] text-[#82958c]">Smart Security, Smarter Home.</p>
      </div>
    </div>
  );
}
