import { GraduationCap, Edit3 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface EducationSectionProps {
  education: {
    institution: string;
    degree: string;
    status: string;
    academicYear: string;
    graduationYear: string;
    grade: string;
    coursework: string[];
  };
  onOpenEditor: (tab?: string) => void;
}

export function EducationSection({ education, onOpenEditor }: EducationSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const detailItems = [
    { label: 'Academic Year', value: education.academicYear },
    { label: 'Graduation Year', value: education.graduationYear },
    { label: 'CGPA / Percentage', value: education.grade },
  ];

  return (
    <section
      id="education"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#070708] border-b border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
              02. Education
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Academic Foundation
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenEditor('education')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Update Academic Details</span>
          </button>
        </div>

        {/* Main Institution Panel */}
        <div className="mt-12 rounded-xl bg-[#101013] border border-white/[0.09] p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-white/[0.08]">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-lg bg-[#17171C] border border-white/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-[#FF5A1F]" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[#FF5A1F] font-medium mb-1">
                  {education.status}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {education.institution}
                </h3>
                <p className="mt-2 text-base text-zinc-300">
                  Bachelor of Engineering · {education.degree}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenEditor('education')}
              className="px-4 py-2 text-xs font-medium text-zinc-200 border border-white/15 hover:border-[#FF5A1F] hover:text-white rounded-sm transition-colors self-start whitespace-nowrap cursor-pointer"
            >
              Edit Fields
            </button>
          </div>

          {/* Editable Academic Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-white/[0.08]">
            {detailItems.map((item) => {
              const isPlaceholder = item.value.startsWith('[');
              return (
                <div key={item.label}>
                  <p className="text-xs text-zinc-500">{item.label}</p>
                  <p
                    className={`mt-2 font-mono-tabular text-base font-medium ${
                      isPlaceholder ? 'text-zinc-500 italic' : 'text-white'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Relevant Coursework List */}
          <div className="pt-8">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-xs text-zinc-500">Relevant Coursework (Editable)</p>
              <span className="text-xs text-zinc-600">
                No scores or courses are assumed
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm">
              {education.coursework.map((course, idx) => {
                const isPlaceholder = course.startsWith('[');
                return (
                  <span key={`${course}-${idx}`} className="inline-flex items-center gap-4">
                    <span className={isPlaceholder ? 'text-zinc-500 italic' : 'text-zinc-200'}>
                      {course}
                    </span>
                    {idx < education.coursework.length - 1 && (
                      <span aria-hidden="true" className="text-[#FF5A1F]/70">
                        ·
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
