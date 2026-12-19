/**
 * Architectural dark grid visual for Project 03 when no custom screenshot is uploaded.
 */
export function ProjectNodeArt({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full bg-[#0C0C0F] overflow-hidden flex items-center justify-center"
      role="img"
      aria-label={`${title} geometric wireframe preview`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 65% 42%, rgba(255, 90, 31, 0.22), transparent 55%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      />
      <svg viewBox="0 0 360 240" className="relative w-4/5 h-4/5" fill="none" aria-hidden="true">
        <rect x="34" y="42" width="120" height="72" rx="6" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" fill="rgba(18,18,22,0.8)" />
        <rect x="46" y="56" width="54" height="6" rx="2" fill="rgba(255,255,255,0.45)" />
        <rect x="46" y="70" width="94" height="4" rx="2" fill="rgba(255,255,255,0.16)" />
        <rect x="46" y="82" width="76" height="4" rx="2" fill="rgba(255,255,255,0.16)" />
        <rect x="46" y="96" width="32" height="6" rx="2" fill="#FF5A1F" />

        <rect x="206" y="122" width="120" height="76" rx="6" stroke="rgba(255,90,31,0.55)" strokeWidth="1.2" fill="rgba(18,18,22,0.9)" />
        <rect x="218" y="136" width="68" height="6" rx="2" fill="rgba(255,255,255,0.75)" />
        <rect x="218" y="150" width="94" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
        <rect x="218" y="162" width="84" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
        <circle cx="308" cy="182" r="5" fill="#FF5A1F" />

        <path d="M154 78 C 186 78, 174 160, 206 160" stroke="#FF5A1F" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="154" cy="78" r="3.5" fill="#070708" stroke="#FF5A1F" strokeWidth="1.5" />
        <circle cx="206" cy="160" r="3.5" fill="#FF5A1F" />
      </svg>
    </div>
  );
}
