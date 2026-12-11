type Props = { size?: number; dark?: boolean; text?: string; className?: string };

export function StampBadge({
  size = 160,
  dark = false,
  text = "ONE DESK · EVERY FILE · HINAYA CONSULTANCY · ",
  className = "",
}: Props) {
  const ring = dark ? "#f4f1ea" : "#0b1a14";
  const fill = dark ? "rgba(244,241,234,0.06)" : "#f4f1ea";
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="stamp-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill={fill} stroke={ring} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="56" fill="none" stroke={ring} strokeOpacity="0.25" strokeDasharray="3 5" />
        <text fill={ring} fontSize="14.5" letterSpacing="3.2" fontFamily="var(--font-geist-mono), monospace">
          <textPath href="#stamp-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 48 48" style={{ width: size * 0.26, height: size * 0.26 }}>
          <rect x="10" y="9" width="7" height="30" rx="3.5" fill={dark ? "#f4f1ea" : "#0f3b2e"} />
          <rect x="31" y="9" width="7" height="30" rx="3.5" fill={dark ? "#f4f1ea" : "#0f3b2e"} />
          <rect x="18.5" y="18.5" width="11" height="11" rx="2" transform="rotate(45 24 24)" fill="#f2a33a" />
        </svg>
      </div>
    </div>
  );
}
