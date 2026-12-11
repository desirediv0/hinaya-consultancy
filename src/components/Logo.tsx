type Props = { className?: string; light?: boolean };

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#0f3b2e" />
      <rect x="12" y="11" width="6" height="26" rx="3" fill="#f4f1ea" />
      <rect x="30" y="11" width="6" height="26" rx="3" fill="#f4f1ea" />
      <rect x="19.5" y="19.5" width="9" height="9" rx="1.5" transform="rotate(45 24 24)" fill="#f2a33a" />
    </svg>
  );
}

export function Logo({ className = "", light = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.45rem] tracking-tight ${light ? "text-paper" : "text-ink"}`}
          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 50' }}
        >
          Hinaya
        </span>
        <span
          className={`mt-1 font-mono text-[0.58rem] uppercase tracking-[0.32em] ${light ? "text-mint/80" : "text-forest-2"}`}
        >
          Consultancy
        </span>
      </span>
    </span>
  );
}
