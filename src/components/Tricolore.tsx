const BANDS = ['bg-[#00853f]', 'bg-[#fdef42]', 'bg-[#e31b23]'] as const;

export function TricoloreRail({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid grid-cols-3 ${className}`}>
      {BANDS.map((band) => (
        <span key={band} className={`h-full ${band}`} />
      ))}
    </span>
  );
}

export function TricoloreDash({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center gap-[2px] ${className}`}>
      {BANDS.map((band) => (
        <span key={band} className={`h-[3px] w-[7px] rounded-[1px] ${band}`} />
      ))}
    </span>
  );
}