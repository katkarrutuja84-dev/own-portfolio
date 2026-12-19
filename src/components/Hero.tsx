import { useRef, useState } from 'react';
import { ArrowDownRight, Mail, Camera, SlidersHorizontal, Upload, Trash2 } from 'lucide-react';
import { HeroCourtLines, BasketballMark } from './CourtGeometry';
import { compressImageToDataUrl } from '../utils/fileHelpers';

interface HeroProps {
  name: string;
  roleLine: string;
  tagline: string;
  institution: string;
  degree: string;
  status: string;
  heroPhotoUrl: string | null;
  onUploadPhoto: (dataUrl: string) => void;
  onRemovePhoto: () => void;
  onOpenEditor: (tab?: string) => void;
}

export function Hero({
  name,
  roleLine,
  tagline,
  institution,
  degree,
  status,
  heroPhotoUrl,
  onUploadPhoto,
  onRemovePhoto,
  onOpenEditor,
}: HeroProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a JPG, PNG, or WebP image.');
      return;
    }
    try {
      setUploadError(null);
      const dataUrl = await compressImageToDataUrl(file, 1100, 0.86);
      onUploadPhoto(dataUrl);
    } catch {
      setUploadError('Could not process that image. Please try another file.');
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-0 overflow-hidden bg-[#070708] court-grid-bg"
    >
      {/* Subtle architectural radial lighting & basketball arc lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 78% 42%, rgba(255, 90, 31, 0.12), transparent 46%), radial-gradient(circle at 12% 85%, rgba(255, 255, 255, 0.03), transparent 42%)',
        }}
      />
      <HeroCourtLines className="absolute inset-0 w-full h-full object-cover opacity-80" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex-1 flex items-center py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Column: Intro, Bold Typography, Tagline & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start animate-reveal-up">
            <p className="text-sm sm:text-[15px] text-zinc-400 tracking-wide mb-4 flex items-center gap-2.5">
              <BasketballMark className="w-4 h-4 text-[#FF5A1F] shrink-0" />
              <span>{institution}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>{degree}</span>
            </p>

            <h1 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.02em] text-white">
              Hi, I&apos;m{' '}
              <span className="text-[#FF5A1F]">{name}</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-200 font-medium max-w-2xl leading-relaxed">
              {roleLine}
            </p>

            <p className="mt-4 font-display text-lg sm:text-2xl font-semibold tracking-[0.04em] text-zinc-400 max-w-2xl">
              {tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-transparent border border-white/25 hover:border-[#FF5A1F] hover:text-[#FF5A1F] rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenEditor('profile')}
                className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                <span>Customize Details</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dedicated User-Uploadable Profile Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center animate-reveal-up">
            <div className="relative w-full max-w-[380px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] flex items-center justify-center">
              {/* Outer subtle circular basketball arc ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-[#FF5A1F]/20 pointer-events-none animate-gentle-float"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-2xl border border-white/[0.07] pointer-events-none"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleFile(e.target.files?.[0])}
                aria-label="Upload your profile photograph"
              />

              {heroPhotoUrl ? (
                <div className="group relative w-full h-full rounded-2xl overflow-hidden bg-[#121216] border border-white/15">
                  <img
                    src={heroPhotoUrl}
                    alt={`Portrait of ${name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070708]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#070708]/85 backdrop-blur-sm border border-white/20 hover:border-[#FF5A1F] rounded-sm transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Replace Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={onRemovePhoto}
                      aria-label="Remove profile photo"
                      className="inline-flex items-center justify-center w-8 h-8 text-zinc-200 bg-[#070708]/85 backdrop-blur-sm border border-white/20 hover:border-red-400 hover:text-red-300 rounded-sm transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`group relative w-full h-full rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center transition-colors duration-200 cursor-pointer border border-dashed ${
                    isDragging
                      ? 'bg-[#FF5A1F]/10 border-[#FF5A1F]'
                      : 'bg-[#111114] border-white/20 hover:border-[#FF5A1F]/80 hover:bg-[#151519]'
                  }`}
                >
                  {/* Subtle geometric crosshair crop corners */}
                  <span aria-hidden="true" className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#FF5A1F]/70" />
                  <span aria-hidden="true" className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#FF5A1F]/70" />
                  <span aria-hidden="true" className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#FF5A1F]/70" />
                  <span aria-hidden="true" className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#FF5A1F]/70" />

                  <div className="w-20 h-20 rounded-full border border-[#FF5A1F]/50 bg-[#0A0A0C] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                    <Camera className="w-8 h-8 text-[#FF5A1F]" strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <p className="font-display text-2xl font-bold tracking-wide text-white">
                    Upload Profile Photograph
                  </p>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed max-w-[240px]">
                    Click or drag your own portrait here. Displays cleanly in Hero &amp; About.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#070708] bg-[#FF5A1F] group-hover:bg-[#FF7340] rounded-sm transition-colors">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Choose Image</span>
                  </span>
                </button>
              )}
            </div>
            {uploadError && (
              <p role="alert" className="mt-3 text-xs text-red-400 max-w-[380px]">
                {uploadError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom full-width editorial summary strip (separate from left column) */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#0B0B0E]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          <div className="py-5 pr-4">
            <p className="text-xs text-zinc-500">Institution</p>
            <p className="mt-1 text-sm font-medium text-zinc-100 truncate" title={institution}>
              {institution}
            </p>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <p className="text-xs text-zinc-500">Discipline</p>
            <p className="mt-1 text-sm font-medium text-zinc-100">{degree}</p>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <p className="text-xs text-zinc-500">Academic Status</p>
            <p className="mt-1 text-sm font-medium text-zinc-100">{status}</p>
          </div>
          <div className="py-5 pl-4 lg:pl-6">
            <p className="text-xs text-zinc-500">Focus</p>
            <p className="mt-1 text-sm font-medium text-[#FF5A1F]">Software &amp; Basketball</p>
          </div>
        </div>
      </div>
    </section>
  );
}
