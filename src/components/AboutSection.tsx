import { useRef, useState } from 'react';
import { Camera, Upload, Edit3 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { compressImageToDataUrl } from '../utils/fileHelpers';

interface AboutSectionProps {
  name: string;
  paragraphs: string[];
  aboutPhotoUrl: string | null;
  heroPhotoUrl: string | null;
  onUploadAboutPhoto: (dataUrl: string) => void;
  onOpenEditor: (tab?: string) => void;
}

export function AboutSection({
  name,
  paragraphs,
  aboutPhotoUrl,
  heroPhotoUrl,
  onUploadAboutPhoto,
  onOpenEditor,
}: AboutSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  const displayPhoto = aboutPhotoUrl || heroPhotoUrl;

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }
    try {
      setError(null);
      const url = await compressImageToDataUrl(file, 1100, 0.85);
      onUploadAboutPhoto(url);
    } catch {
      setError('Unable to read image. Try a smaller file.');
    }
  };

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-24 md:py-32 bg-[#0A0A0D] border-b border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-2">
              01. About Me
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Balancing Logic, Craft &amp; Athletics
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenEditor('profile')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Edit Bio</span>
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Professional Photograph Slot */}
          <div className="lg:col-span-5 flex flex-col">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => handleFile(e.target.files?.[0])}
              aria-label="Upload secondary portrait photograph"
            />
            {displayPhoto ? (
              <div className="group relative flex-1 min-h-[360px] rounded-xl overflow-hidden bg-[#121216] border border-white/10">
                <img
                  src={displayPhoto}
                  alt={`About portrait of ${name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070708]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="text-xs text-zinc-300">
                    {aboutPhotoUrl ? 'Custom About Photo' : 'Synced with Hero Portrait'}
                  </span>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#070708]/85 border border-white/20 hover:border-[#FF5A1F] rounded-sm transition-colors cursor-pointer"
                  >
                    <Upload className="w-3 h-3" aria-hidden="true" />
                    <span>Upload Different</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="group relative flex-1 min-h-[360px] rounded-xl border border-dashed border-white/20 hover:border-[#FF5A1F]/70 bg-[#111115] flex flex-col items-center justify-center p-8 text-center transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full border border-white/15 group-hover:border-[#FF5A1F] flex items-center justify-center mb-5 transition-colors">
                  <Camera className="w-6 h-6 text-[#FF5A1F]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="font-display text-2xl font-semibold text-white">
                  Add Professional Photo
                </p>
                <p className="mt-2 text-sm text-zinc-400 max-w-xs leading-relaxed">
                  Upload a candid campus shot, desk setup, or portrait alongside your introduction.
                </p>
                <span className="mt-5 text-xs font-semibold text-[#FF5A1F] group-hover:underline">
                  Select image file
                </span>
              </button>
            )}
            {error && (
              <p role="alert" className="mt-2 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-6 text-base sm:text-[17px] text-zinc-300 leading-[1.75] max-w-[65ch]">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-lg sm:text-xl text-white font-medium leading-[1.65]' : ''}
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-zinc-500">Engineering</p>
                <p className="mt-1.5 text-sm font-medium text-white">Problem Solving &amp; Core CS</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Mindset</p>
                <p className="mt-1.5 text-sm font-medium text-white">Continuous Daily Growth</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Athletics</p>
                <p className="mt-1.5 text-sm font-medium text-[#FF5A1F]">Basketball &amp; Teamwork</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
