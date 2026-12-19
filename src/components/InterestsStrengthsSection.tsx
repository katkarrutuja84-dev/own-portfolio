import { Code2, BookOpen, Puzzle, Compass } from 'lucide-react';
import { INTERESTS_LIST, STRENGTHS_LIST } from '../data/defaultPortfolio';
import { BasketballMark, CourtKeyDivider } from './CourtGeometry';
import { useScrollReveal } from '../hooks/useScrollReveal';

function InterestIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'code':
      return <Code2 className="w-5 h-5 text-[#FF5A1F]" strokeWidth={1.7} aria-hidden="true" />;
    case 'basketball':
      return <BasketballMark className="w-5 h-5 text-[#FF5A1F]" />;
    case 'book':
      return <BookOpen className="w-5 h-5 text-[#FF5A1F]" strokeWidth={1.7} aria-hidden="true" />;
    case 'puzzle':
      return <Puzzle className="w-5 h-5 text-[#FF5A1F]" strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Compass className="w-5 h-5 text-[#FF5A1F]" strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function InterestsStrengthsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="interests"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#0A0A0D] border-b border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Part 1: My Interests */}
        <div className="pb-10 border-b border-white/[0.08]">
          <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
            06. My Interests
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            What Keeps Me Curious &amp; Driven
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {INTERESTS_LIST.map((item) => (
            <div
              key={item.title}
              className="group rounded-lg bg-[#111115] border border-white/[0.08] hover:border-[#FF5A1F]/60 p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="w-10 h-10 rounded-md bg-[#18181E] border border-white/[0.08] flex items-center justify-center mb-5 transition-colors group-hover:border-[#FF5A1F]/40">
                <InterestIcon icon={item.icon} />
              </div>
              <h3 className="font-display text-xl font-bold text-white leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Center Court Key Hairline Divider */}
        <div className="my-20">
          <CourtKeyDivider />
        </div>

        {/* Part 2: Personality & Strengths */}
        <div className="pb-10 border-b border-white/[0.08]">
          <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
            07. Personality &amp; Strengths
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Principles I Bring to Every Team
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-white/[0.08]">
          {STRENGTHS_LIST.map((item, idx) => (
            <div
              key={item.title}
              className={`py-8 md:px-6 md:border-b md:border-white/[0.08] ${
                idx % 3 === 0 ? 'lg:pl-0' : ''
              } ${idx % 3 === 2 ? 'lg:pr-0' : ''} ${
                idx >= 3 ? 'lg:border-b-0' : ''
              }`}
            >
              <p className="font-mono-tabular text-xs text-[#FF5A1F]">{item.index}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
