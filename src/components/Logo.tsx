export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="#0A1A2F" />
      <path
        d="M8 26c5-1.5 6.5-9 11.5-10.5S26 18 33 16"
        fill="none"
        stroke="#60C1E5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 6"
      />
      <circle cx="20" cy="15" r="3.6" fill="#60C1E5" />
      <path d="M13 30h14" stroke="#F2F8FB" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={inverted ? 'inline-flex rounded-[10px] ring-1 ring-white/20' : 'inline-flex'}>
        <LogoMark />
      </span>
      <span
        className={`font-display text-lg font-semibold tracking-tight ${
          inverted ? 'text-paper' : 'text-ink'
        }`}
      >
        CarTrace
      </span>
    </span>
  );
}
