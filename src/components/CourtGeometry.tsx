interface CourtArcProps {
  className?: string;
}

/**
 * Subtle hairline basketball court arcs used as atmospheric architectural accents.
 */
export function HeroCourtLines({ className = '' }: CourtArcProps) {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="960" cy="400" r="275" stroke="rgba(255,90,31,0.16)" strokeWidth="1" />
      <circle cx="960" cy="400" r="195" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="6 10" />
      <path d="M960 60 L960 740" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
      <path
        d="M685 400 A275 275 0 0 1 1200 185"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1"
      />
      <circle cx="960" cy="400" r="6" fill="none" stroke="rgba(255,90,31,0.35)" strokeWidth="1" />
    </svg>
  );
}

export function BasketballMark({ className = 'w-5 h-5' }: CourtArcProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.75 12h18.5" />
      <path d="M12 2.75v18.5" />
      <path d="M5.6 5.6c2.6 2.6 2.6 10.2 0 12.8" />
      <path d="M18.4 5.6c-2.6 2.6-2.6 10.2 0 12.8" />
    </svg>
  );
}

export function CourtKeyDivider({ className = '' }: CourtArcProps) {
  return (
    <svg
      viewBox="0 0 400 24"
      fill="none"
      aria-hidden="true"
      className={`w-full h-6 ${className}`}
      preserveAspectRatio="none"
    >
      <line x1="0" y1="12" x2="178" y2="12" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
      <circle cx="200" cy="12" r="7" stroke="#FF5A1F" strokeWidth="1.25" />
      <circle cx="200" cy="12" r="2" fill="#FF5A1F" />
      <line x1="222" y1="12" x2="400" y2="12" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
    </svg>
  );
}
