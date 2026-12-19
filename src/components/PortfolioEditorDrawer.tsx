import { useEffect, useState } from 'react';
import { X, Plus, Trash2, RotateCcw, Upload } from 'lucide-react';
import { PortfolioData, SkillCategory, SkillLevel } from '../types';
import { compressImageToDataUrl } from '../utils/fileHelpers';

interface PortfolioEditorDrawerProps {
  open: boolean;
  initialTab?: string;
  data: PortfolioData;
  onClose: () => void;
  onUpdate: (updater: (prev: PortfolioData) => PortfolioData) => void;
  onReset: () => void;
}

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export function PortfolioEditorDrawer({
  open,
  initialTab = 'profile',
  data,
  onClose,
  onUpdate,
  onReset,
}: PortfolioEditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] =
    useState<SkillCategory>('Programming Languages');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (open && initialTab) {
      setActiveTab(initialTab);
      setConfirmReset(false);
    }
  }, [open, initialTab]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleProjectImage = async (projectId: string, file?: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = await compressImageToDataUrl(file, 1000, 0.82);
    onUpdate((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, imageUrl: url } : p)),
    }));
  };

  const addSkill = () => {
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    onUpdate((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `skill-${Date.now()}`,
          name: trimmed,
          category: newSkillCategory,
          level: 'Beginner',
          progress: 35,
          note: 'Recently added skill — customize this note anytime.',
        },
      ],
    }));
    setNewSkillName('');
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 bg-[#0A0A0D] border border-white/15 focus:border-[#FF5A1F] rounded-sm outline-none transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#050506]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Edit portfolio details"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#111114] border-l border-white/10 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Customize Portfolio
            </h2>
            <p className="text-xs text-zinc-400">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-white/15 text-zinc-300 hover:border-[#FF5A1F] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-6 pt-3 border-b border-white/[0.08] flex items-center gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#FF5A1F] text-white'
                    : 'border-transparent text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Display Name</label>
                <input
                  type="text"
                  value={data.profile.name}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, name: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Navbar Wordmark</label>
                <input
                  type="text"
                  value={data.profile.brandShort}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, brandShort: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Introduction Line</label>
                <input
                  type="text"
                  value={data.profile.roleLine}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, roleLine: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Personal Tagline</label>
                <input
                  type="text"
                  value={data.profile.tagline}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, tagline: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">
                  About Paragraphs (blank line separates paragraphs)
                </label>
                <textarea
                  rows={8}
                  value={data.profile.aboutParagraphs.join('\n\n')}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        aboutParagraphs: e.target.value
                          .split(/\n{2,}/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Institution</label>
                <input
                  type="text"
                  value={data.education.institution}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      education: { ...prev.education, institution: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Degree</label>
                  <input
                    type="text"
                    value={data.education.degree}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        education: { ...prev.education, degree: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Status</label>
                  <input
                    type="text"
                    value={data.education.status}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        education: { ...prev.education, status: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Academic Year</label>
                  <input
                    type="text"
                    value={data.education.academicYear}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        education: { ...prev.education, academicYear: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Graduation Year</label>
                  <input
                    type="text"
                    value={data.education.graduationYear}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        education: { ...prev.education, graduationYear: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">CGPA or Percentage</label>
                <input
                  type="text"
                  value={data.education.grade}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      education: { ...prev.education, grade: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">
                  Relevant Coursework (one per line)
                </label>
                <textarea
                  rows={5}
                  value={data.education.coursework.join('\n')}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      education: {
                        ...prev.education,
                        coursework: e.target.value
                          .split('\n')
                          .map((c) => c.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-5">
              {/* Add New Skill */}
              <div className="p-4 rounded-lg bg-[#0A0A0D] border border-white/[0.08] space-y-3">
                <p className="text-xs font-medium text-white">Add New Skill</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g., JavaScript, SQL, Git"
                    className={`${inputClass} flex-1`}
                  />
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                    className="px-3 py-2.5 text-xs text-white bg-[#111114] border border-white/15 rounded-sm outline-none"
                  >
                    <option value="Programming Languages">Programming Languages</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Additional Interests">Additional Interests</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={addSkill}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Skill</span>
                </button>
              </div>

              {/* Existing Skills */}
              <div className="space-y-3">
                {data.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-lg bg-[#0A0A0D] border border-white/[0.08] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) =>
                          onUpdate((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id ? { ...s, name: e.target.value } : s
                            ),
                          }))
                        }
                        className="text-sm font-semibold text-white bg-transparent border-b border-transparent focus:border-[#FF5A1F] outline-none flex-1"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate((prev) => ({
                            ...prev,
                            skills: prev.skills.filter((s) => s.id !== skill.id),
                          }))
                        }
                        aria-label={`Delete ${skill.name}`}
                        className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 items-center">
                      <select
                        value={skill.level}
                        onChange={(e) =>
                          onUpdate((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id
                                ? { ...s, level: e.target.value as SkillLevel }
                                : s
                            ),
                          }))
                        }
                        className="px-2.5 py-1.5 text-xs text-zinc-200 bg-[#141418] border border-white/15 rounded-sm outline-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Exploring">Exploring</option>
                      </select>
                      <label className="flex items-center gap-2 text-xs text-zinc-400">
                        <input
                          type="range"
                          min={5}
                          max={100}
                          step={5}
                          value={skill.progress}
                          onChange={(e) =>
                            onUpdate((prev) => ({
                              ...prev,
                              skills: prev.skills.map((s) =>
                                s.id === skill.id
                                  ? { ...s, progress: Number(e.target.value) }
                                  : s
                              ),
                            }))
                          }
                          className="accent-[#FF5A1F] flex-1"
                        />
                        <span className="font-mono-tabular w-9 text-right text-zinc-200">
                          {skill.progress}%
                        </span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              {data.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className="p-4 rounded-lg bg-[#0A0A0D] border border-white/[0.08] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono-tabular text-xs text-[#FF5A1F]">
                      Project 0{idx + 1}
                    </p>
                    <label className="inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-[#FF5A1F] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleProjectImage(project.id, e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    value={project.title}
                    placeholder="Project title"
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        projects: prev.projects.map((p) =>
                          p.id === project.id ? { ...p, title: e.target.value } : p
                        ),
                      }))
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    value={project.label}
                    placeholder="Project label (e.g., Web App)"
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        projects: prev.projects.map((p) =>
                          p.id === project.id
                            ? { ...p, label: e.target.value, isPlaceholder: false }
                            : p
                        ),
                      }))
                    }
                    className={inputClass}
                  />

                  <textarea
                    rows={3}
                    value={project.description}
                    placeholder="Short project description"
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        projects: prev.projects.map((p) =>
                          p.id === project.id ? { ...p, description: e.target.value } : p
                        ),
                      }))
                    }
                    className={`${inputClass} resize-y`}
                  />

                  <input
                    type="text"
                    value={project.technologies.join(', ')}
                    placeholder="Technologies (comma-separated)"
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        projects: prev.projects.map((p) =>
                          p.id === project.id
                            ? {
                                ...p,
                                technologies: e.target.value
                                  .split(',')
                                  .map((t) => t.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className={inputClass}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="url"
                      value={project.githubUrl}
                      placeholder="GitHub repository URL"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === project.id ? { ...p, githubUrl: e.target.value } : p
                          ),
                        }))
                      }
                      className={inputClass}
                    />
                    <input
                      type="url"
                      value={project.liveDemoUrl}
                      placeholder="Live demo URL"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === project.id ? { ...p, liveDemoUrl: e.target.value } : p
                          ),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={data.contact.email}
                  placeholder="you@example.com"
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={data.contact.linkedin}
                  placeholder="https://linkedin.com/in/your-handle"
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, linkedin: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">GitHub Profile URL</label>
                <input
                  type="url"
                  value={data.contact.github}
                  placeholder="https://github.com/your-username"
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, github: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Instagram Profile URL</label>
                <input
                  type="url"
                  value={data.contact.instagram}
                  placeholder="https://instagram.com/your-handle"
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, instagram: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Availability Note</label>
                <textarea
                  rows={2}
                  value={data.contact.availabilityNote}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, availabilityNote: e.target.value },
                    }))
                  }
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-4 bg-[#0D0D10]">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-300">Reset all edits?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-sm cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors cursor-pointer"
          >
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
