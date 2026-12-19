import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { usePortfolioStore } from './hooks/usePortfolioStore';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BasketballSection } from './components/BasketballSection';
import { InterestsStrengthsSection } from './components/InterestsStrengthsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PortfolioEditorDrawer } from './components/PortfolioEditorDrawer';

export default function App() {
  const { data, updateData, resetToDefault, downloadResume, storageWarning } =
    usePortfolioStore();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState('profile');

  const openEditor = (tab = 'profile') => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleNavbarResume = () => {
    const downloaded = downloadResume();
    if (!downloaded) {
      const el = document.getElementById('resume-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F5F5F7]">
      <Navbar
        brandShort={data.profile.brandShort}
        hasResume={Boolean(data.resume.dataUrl)}
        onResumeClick={handleNavbarResume}
      />

      {storageWarning && (
        <div
          role="alert"
          className="fixed top-[72px] inset-x-0 z-30 bg-[#1B120E] border-b border-[#FF5A1F]/40 px-5 py-2 text-xs text-center text-zinc-200"
        >
          {storageWarning}
        </div>
      )}

      <main>
        <Hero
          name={data.profile.name}
          roleLine={data.profile.roleLine}
          tagline={data.profile.tagline}
          institution={data.education.institution}
          degree={data.education.degree}
          status={data.education.status}
          heroPhotoUrl={data.profile.heroPhotoUrl}
          onUploadPhoto={(url) =>
            updateData((prev) => ({
              ...prev,
              profile: { ...prev.profile, heroPhotoUrl: url },
            }))
          }
          onRemovePhoto={() =>
            updateData((prev) => ({
              ...prev,
              profile: { ...prev.profile, heroPhotoUrl: null },
            }))
          }
          onOpenEditor={openEditor}
        />

        <MarqueeRibbon />

        <AboutSection
          name={data.profile.name}
          paragraphs={data.profile.aboutParagraphs}
          aboutPhotoUrl={data.profile.aboutPhotoUrl}
          heroPhotoUrl={data.profile.heroPhotoUrl}
          onUploadAboutPhoto={(url) =>
            updateData((prev) => ({
              ...prev,
              profile: { ...prev.profile, aboutPhotoUrl: url },
            }))
          }
          onOpenEditor={openEditor}
        />

        <EducationSection education={data.education} onOpenEditor={openEditor} />

        <SkillsSection skills={data.skills} onOpenEditor={openEditor} />

        <ProjectsSection projects={data.projects} onOpenEditor={openEditor} />

        <BasketballSection
          headline={data.basketball.headline}
          description={data.basketball.description}
          highlights={data.basketball.highlights}
          gallery={data.basketball.gallery}
          onAddGalleryPhoto={(photo) =>
            updateData((prev) => ({
              ...prev,
              basketball: {
                ...prev.basketball,
                gallery: [...prev.basketball.gallery, photo],
              },
            }))
          }
          onRemoveGalleryPhoto={(id) =>
            updateData((prev) => ({
              ...prev,
              basketball: {
                ...prev.basketball,
                gallery: prev.basketball.gallery.filter((p) => p.id !== id),
              },
            }))
          }
        />

        <InterestsStrengthsSection />

        <ContactSection
          contact={data.contact}
          resume={data.resume}
          onUploadResume={(fileName, dataUrl) =>
            updateData((prev) => ({
              ...prev,
              resume: {
                fileName,
                dataUrl,
                uploadedAt: new Date().toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                }),
              },
            }))
          }
          onDownloadResume={downloadResume}
          onOpenEditor={openEditor}
        />
      </main>

      <Footer
        name={data.profile.name}
        institution={data.education.institution}
        onOpenEditor={() => openEditor('profile')}
      />

      {/* Quiet floating edit trigger for owner convenience */}
      <button
        type="button"
        onClick={() => openEditor('profile')}
        aria-label="Open portfolio editor"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#131317]/92 backdrop-blur-md border border-white/15 hover:border-[#FF5A1F] rounded-sm shadow-lg transition-colors cursor-pointer"
      >
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
        <span>Edit Portfolio</span>
      </button>

      <PortfolioEditorDrawer
        open={editorOpen}
        initialTab={editorTab}
        data={data}
        onClose={() => setEditorOpen(false)}
        onUpdate={updateData}
        onReset={resetToDefault}
      />
    </div>
  );
}
