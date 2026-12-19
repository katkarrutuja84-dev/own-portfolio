import { ArrowUp } from 'lucide-react';

interface FooterProps {
  name: string;
  institution: string;
  onOpenEditor: () => void;
}

export function Footer({ name, institution, onOpenEditor }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050506] border-t border-white/[0.08] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-xl font-bold text-white tracking-tight">
            {name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {institution} · Computer Engineering · © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#basketball" className="hover:text-white transition-colors">
            Basketball
          </a>
          <button
            type="button"
            onClick={onOpenEditor}
            className="hover:text-[#FF5A1F] transition-colors cursor-pointer"
          >
            Edit Portfolio
          </button>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#FF5A1F] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
