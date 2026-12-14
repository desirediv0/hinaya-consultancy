type Props = { className?: string; light?: boolean };

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="8" fill="#0c3566" />
      <rect x="12" y="11" width="6" height="26" rx="1.5" fill="#ffffff" />
      <rect x="30" y="11" width="6" height="26" rx="1.5" fill="#ffffff" />
      <rect x="19.5" y="19.5" width="9" height="9" rx="1" transform="rotate(45 24 24)" fill="#e9a325" />
    </svg>
  );
}

export function Logo({ className = "", light = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.35rem] font-bold tracking-tight ${light ? "text-white" : "text-navy-800"}`}
        >
          HINAYA
        </span>
        <span
          className={`mt-1 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${
            light ? "text-gold" : "text-gold-600"
          }`}
        >
          Consultancy
        </span>
      </span>
    </span>
  );
}
