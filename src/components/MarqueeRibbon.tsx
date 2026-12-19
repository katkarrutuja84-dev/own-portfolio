export function MarqueeRibbon() {
  const items = [
    'Computer Engineering',
    'Problem Solving',
    'C & C++',
    'Python & Java',
    'Web Development',
    'Basketball Discipline',
    'Continuous Learning',
    'Dr. D. Y. Patil College of Engineering',
  ];

  const track = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B0E] py-4 select-none"
    >
      <div className="animate-marquee items-center gap-8">
        {track.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.06em] text-zinc-400">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          </span>
        ))}
      </div>
    </div>
  );
}
