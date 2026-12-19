import { useRef, useState, FormEvent } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  Send,
  Download,
  Upload,
  FileText,
  CheckCircle2,
  Edit3,
  ArrowUpRight,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { readFileAsDataUrl, safeExternalUrl } from '../utils/fileHelpers';

interface ContactSectionProps {
  contact: {
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
    availabilityNote: string;
  };
  resume: {
    fileName: string | null;
    dataUrl: string | null;
    uploadedAt: string | null;
  };
  onUploadResume: (fileName: string, dataUrl: string) => void;
  onDownloadResume: () => boolean;
  onOpenEditor: (tab?: string) => void;
}

export function ContactSection({
  contact,
  resume,
  onUploadResume,
  onDownloadResume,
  onOpenEditor,
}: ContactSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const resumeInputRef = useRef<HTMLInputElement | null>(null);

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);

  const hasValidEmail =
    contact.email && !contact.email.startsWith('[') && contact.email.includes('@');

  const handleResumeFile = async (file?: File) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setResumeNotice('Please choose a resume file smaller than 3 MB for local browser storage.');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onUploadResume(file.name, dataUrl);
      setResumeNotice(`Resume "${file.name}" attached and ready for download.`);
    } catch {
      setResumeNotice('Could not read that file. Please try again.');
    }
  };

  const handleDownloadClick = () => {
    const ok = onDownloadResume();
    if (!ok) {
      setResumeNotice('No resume file uploaded yet. Click "Upload Resume" below to attach your PDF or DOCX.');
    } else {
      setResumeNotice(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email || !message) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const socialLinks = [
    {
      label: 'Email',
      value: contact.email,
      href: hasValidEmail ? `mailto:${contact.email}` : null,
      icon: <Mail className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />,
    },
    {
      label: 'LinkedIn',
      value: contact.linkedin || '[Add LinkedIn URL]',
      href: safeExternalUrl(contact.linkedin),
      icon: <Linkedin className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />,
    },
    {
      label: 'GitHub',
      value: contact.github || '[Add GitHub URL]',
      href: safeExternalUrl(contact.github),
      icon: <Github className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />,
    },
    {
      label: 'Instagram',
      value: contact.instagram || '[Add Instagram URL]',
      href: safeExternalUrl(contact.instagram),
      icon: <Instagram className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#070708]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
              08. Contact
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl">
              {contact.availabilityNote}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEditor('contact')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Edit Contact Links</span>
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Social / Direct Links + Resume Block */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {socialLinks.map((item) => {
                const isPlaceholder = item.value.startsWith('[');
                return (
                  <div
                    key={item.label}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-sm bg-[#121216] border border-white/[0.08] flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.label === 'Email' ? undefined : '_blank'}
                            rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                            className="block text-sm font-medium text-white hover:text-[#FF5A1F] transition-colors truncate"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p
                            className={`text-sm truncate ${
                              isPlaceholder ? 'text-zinc-500 italic' : 'text-zinc-200'
                            }`}
                          >
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.label === 'Email' ? undefined : '_blank'}
                        rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                        aria-label={`Open ${item.label}`}
                        className="text-zinc-400 hover:text-[#FF5A1F] transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenEditor('contact')}
                        className="text-xs text-zinc-500 hover:text-[#FF5A1F] transition-colors shrink-0 cursor-pointer"
                      >
                        Set
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Downloadable Resume Card */}
            <div
              id="resume-section"
              className="rounded-xl bg-[#101014] border border-white/[0.09] p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-[#18181D] border border-white/10 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[#FF5A1F]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Resume
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 break-words">
                    {resume.fileName
                      ? `${resume.fileName}${resume.uploadedAt ? ` · Added ${resume.uploadedAt}` : ''}`
                      : 'Placeholder — attach your actual PDF or DOCX resume to enable instant downloads.'}
                  </p>
                </div>
              </div>

              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf"
                className="sr-only"
                onChange={(e) => handleResumeFile(e.target.files?.[0])}
                aria-label="Upload resume file"
              />

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => resumeInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#17171C] border border-white/15 hover:border-[#FF5A1F] rounded-sm transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{resume.fileName ? 'Replace File' : 'Upload Resume'}</span>
                </button>
              </div>

              {resumeNotice && (
                <p role="status" className="mt-3 text-xs text-zinc-300 leading-relaxed">
                  {resumeNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-xl bg-[#101014] border border-white/[0.09] p-6 sm:p-10">
            <h3 className="font-display text-3xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Reach out about internships, college projects, software ideas, or a pickup game.
            </p>

            {submitted ? (
              <div className="mt-8 py-10 px-6 rounded-lg bg-[#141418] border border-[#FF5A1F]/40 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#FF5A1F] mx-auto mb-3" aria-hidden="true" />
                <p className="font-display text-2xl font-bold text-white">
                  Message Ready to Send
                </p>
                <p className="mt-2 text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you, {formState.name}. Your note has been captured locally in this preview.{' '}
                  {hasValidEmail
                    ? 'You can also launch your email app directly below.'
                    : 'Once you add your real email in Edit Contact Links, visitors can open a pre-filled email directly.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {hasValidEmail && (
                    <a
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(
                        `Portfolio inquiry from ${formState.name}`
                      )}&body=${encodeURIComponent(
                        `${formState.message}\n\n— ${formState.name} (${formState.email})`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', email: '', message: '' });
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-[#FF5A1F] rounded-sm transition-colors cursor-pointer"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-4 py-3 text-sm text-white placeholder-zinc-500 bg-[#0A0A0D] border border-white/15 focus:border-[#FF5A1F] rounded-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm text-white placeholder-zinc-500 bg-[#0A0A0D] border border-white/15 focus:border-[#FF5A1F] rounded-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 text-sm text-white placeholder-zinc-500 bg-[#0A0A0D] border border-white/15 focus:border-[#FF5A1F] rounded-sm outline-none transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-red-400">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
