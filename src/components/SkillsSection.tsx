import { useState } from 'react';
import { Code2, Globe, Compass, Edit3 } from 'lucide-react';
import { SkillCategory, SkillItem } from '../types';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SkillsSectionProps {
  skills: SkillItem[];
  onOpenEditor: (tab?: string) => void;
}

const FILTER_OPTIONS: Array<'All' | SkillCategory> = [
  'All',
  'Programming Languages',
  'Web Development',
  'Additional Interests',
];

function CategoryIcon({ category }: { category: SkillCategory }) {
  if (category === 'Programming Languages') {
    return <Code2 className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />;
  }
  if (category === 'Web Development') {
    return <Globe className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />;
  }
  return <Compass className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />;
}

export function SkillsSection({ skills, onOpenEditor }: SkillsSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#0A0A0D] border-b border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
              03. Technical Skills
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Core Technologies &amp; Focus Areas
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl">
              An honest snapshot of my current foundations. Levels and progress indicators can be adjusted anytime as I learn more.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenEditor('skills')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Update or Add Skills</span>
          </button>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedCategory === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(option)}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#FF5A1F] text-[#070708]'
                    : 'bg-[#141418] text-zinc-300 border border-white/[0.08] hover:border-white/25 hover:text-white'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((skill) => (
            <article
              key={skill.id}
              className="group relative rounded-lg bg-[#101014] border border-white/[0.08] hover:border-[#FF5A1F]/55 p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    <CategoryIcon category={skill.category} />
                    <span>{skill.category}</span>
                  </span>
                  <span className="font-mono-tabular text-zinc-300">
                    {skill.level}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white tracking-tight group-hover:text-[#FF5A1F] transition-colors">
                  {skill.name}
                </h3>

                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {skill.note}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
                  <span>Self-assessed progress</span>
                  <span className="font-mono-tabular text-zinc-300">{skill.progress}%</span>
                </div>
                <div
                  className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={skill.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} progress`}
                >
                  <div
                    className="h-full bg-[#FF5A1F] rounded-full transition-transform duration-500 origin-left"
                    style={{ width: `${Math.min(100, Math.max(0, skill.progress))}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
