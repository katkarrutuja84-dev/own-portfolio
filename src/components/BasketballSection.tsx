import { useRef, useState, useEffect } from 'react';
import { Upload, Trash2, X, Maximize2, ImagePlus } from 'lucide-react';
import { ASSETS } from '../data/defaultPortfolio';
import { BasketballPhoto } from '../types';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { compressImageToDataUrl } from '../utils/fileHelpers';

interface BasketballSectionProps {
  headline: string;
  description: string;
  highlights: { title: string; text: string }[];
  gallery: BasketballPhoto[];
  onAddGalleryPhoto: (photo: BasketballPhoto) => void;
  onRemoveGalleryPhoto: (id: string) => void;
}

export function BasketballSection({
  headline,
  description,
  highlights,
  gallery,
  onAddGalleryPhoto,
  onRemoveGalleryPhoto,
}: BasketballSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<BasketballPhoto | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError(null);
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files (JPG, PNG, WebP) can be added to the gallery.');
        continue;
      }
      try {
        const dataUrl = await compressImageToDataUrl(file, 1200, 0.82);
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        onAddGalleryPhoto({
          id: `bb-user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: cleanTitle || 'Court Moment',
          caption: 'Uploaded basketball photograph',
          imageUrl: dataUrl,
          isUserUpload: true,
        });
      } catch {
        setUploadError('Could not process one of the selected photos.');
      }
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <section
      id="basketball"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#050506] border-b border-white/[0.08] overflow-hidden`}
    >
      {/* Dramatic Full-Width Court Banner */}
      <div className="relative min-h-[520px] md:min-h-[600px] flex items-end overflow-hidden">
        <img
          src={ASSETS.courtBanner}
          alt="Moody spotlight over an empty indoor basketball court"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/60 to-[#050506]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050506]/90 via-[#050506]/45 to-transparent"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 md:py-24">
          <p className="text-xs font-medium text-[#FF5A1F] tracking-wide mb-3">
            05. My Basketball Journey
          </p>
          <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.015em] text-white max-w-4xl">
            {headline}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-zinc-200 max-w-2xl leading-[1.75]">
            {description}
          </p>
        </div>
      </div>

      {/* Court Values Row */}
      <div className="border-t border-white/[0.08] bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {highlights.map((item, idx) => (
            <div key={item.title} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono-tabular text-xs text-[#FF5A1F]">0{idx + 1}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Atmospheric Feature Statement + Macro Leather Visual */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="relative rounded-2xl overflow-hidden bg-[#0D0D10] border border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#FF5A1F] mb-3">
              The Shared Mindset
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Debugging Code &amp; Reading the Court Require the Same Calm Focus.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Every missed shot teaches adjustment. Every compiler error teaches precision. Both rewards belong to the person who shows up consistently and keeps refining fundamentals.
            </p>
          </div>
          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-full min-h-[280px] relative overflow-hidden">
            <img
              src={ASSETS.leatherMacro}
              alt="Macro studio photograph of a pebbled basketball with orange seam rim lighting"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0D0D10] via-transparent to-transparent hidden lg:block w-24"
            />
          </div>
        </div>

        {/* Interactive Basketball Photo Gallery */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Court &amp; Training Gallery
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Click any image to view fullscreen, or upload your own game and practice photographs.
              </p>
            </div>
            <div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => handleFiles(e.target.files)}
                aria-label="Upload basketball photographs"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#070708] bg-[#FF5A1F] hover:bg-[#FF7340] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Your Photos</span>
              </button>
            </div>
          </div>

          {uploadError && (
            <p role="alert" className="mt-4 text-xs text-red-400">
              {uploadError}
            </p>
          )}

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((photo) => (
              <figure
                key={photo.id}
                className="group relative rounded-xl overflow-hidden bg-[#101014] border border-white/[0.08] flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    onClick={() => setLightboxPhoto(photo)}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070708]/80 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      aria-label={`Inspect ${photo.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#070708]/85 border border-white/20 text-white hover:border-[#FF5A1F] cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveGalleryPhoto(photo.id)}
                      aria-label={`Remove ${photo.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#070708]/85 border border-white/20 text-zinc-200 hover:border-red-400 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <figcaption className="p-4">
                  <p className="font-medium text-sm text-white truncate">{photo.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400 truncate">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}

            {/* Dedicated Interactive Upload Slot Card */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="group min-h-[260px] rounded-xl border border-dashed border-white/20 hover:border-[#FF5A1F] bg-[#0D0D11] hover:bg-[#131318] p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full border border-white/15 group-hover:border-[#FF5A1F] flex items-center justify-center mb-4 transition-colors">
                <ImagePlus className="w-5 h-5 text-[#FF5A1F]" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-bold text-white">
                Upload Court Moment
              </p>
              <p className="mt-1.5 text-xs text-zinc-400 max-w-[200px] leading-relaxed">
                Add game shots, team photos, or practice sessions from your device.
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 bg-[#050506]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close fullscreen preview"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 bg-[#111114] text-white hover:border-[#FF5A1F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxPhoto.imageUrl}
              alt={lightboxPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded-lg object-contain border border-white/10"
            />
            <div className="mt-4 text-center">
              <p className="font-display text-2xl font-bold text-white">
                {lightboxPhoto.title}
              </p>
              <p className="text-sm text-zinc-400 mt-1">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
