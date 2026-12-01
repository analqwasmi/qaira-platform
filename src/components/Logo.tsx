type Props = { className?: string; gold?: string; title?: string };

/** QAIRA monogram: ring (Q) + inner Λ (A) whose right leg exits as the Q tail, gold drop as crossbar. */
export function Monogram({ className, gold = "#B08D57", title = "QAIRA" }: Props) {
  const id = "qm-clip";
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      <clipPath id={id}>
        <circle cx="60" cy="60" r="46.3" />
        <polygon points="60,68 130,68 130,130 78,130" />
      </clipPath>
      <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeWidth="4.6" />
      <g clipPath={`url(#${id})`} stroke="currentColor" strokeWidth="4.6" fill="none">
        <line x1="60" y1="8" x2="21.24" y2="99.13" />
        <line x1="60" y1="8" x2="104.49" y2="111.41" />
      </g>
      <circle cx="60" cy="66" r="5.2" fill={gold} />
    </svg>
  );
}

/** Hairline geometric wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="-6 -8 532 122" className={className} role="img" aria-label="QAIRA">
      <g fill="none" stroke="currentColor" strokeWidth="7.2">
        <circle cx="50" cy="50" r="50" />
        <line x1="66.93" y1="71.67" x2="87.56" y2="98.07" />
        <clipPath id="qw-clip"><rect x="-10" y="-3.6" width="538" height="107.2" /></clipPath>
        <g clipPath="url(#qw-clip)">
          <polyline points="138,110 184,-6 230,110" strokeLinejoin="miter" />
          <line x1="272" y1="-3.6" x2="272" y2="103.6" />
          <path d="M318,105.6 V0 H354 A26,26 0 0 1 354,52 H318 M348,52 L394,110" strokeLinejoin="miter" />
          <polyline points="428,110 474,-6 520,110" strokeLinejoin="miter" />
        </g>
      </g>
    </svg>
  );
}

export function Lockup({ className, gold }: { className?: string; gold?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`} dir="ltr">
      <Monogram className="h-8 w-8" gold={gold} />
      <Wordmark className="h-[15px] w-auto" />
    </span>
  );
}
