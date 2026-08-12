import React, { useEffect } from 'react';
import { X, ZoomIn, Info } from 'lucide-react';
import { ProjectItem } from '../types';
import { Image } from './Image';

interface LightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl bg-white/95 backdrop-blur-2xl border border-white/90 rounded-3xl overflow-hidden shadow-2xl flex flex-col text-[#1A211D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-5 bg-white border-b border-neutral-200/80">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1A211D]">
            <span className="p-1.5 rounded-xl bg-[#EEF7F1] text-[#4CAF78]">
              <ZoomIn className="w-4 h-4" />
            </span>
            <span>Esimerkki palvelusta: {project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#556059] hover:text-[#1A211D] hover:bg-neutral-100 transition-colors"
            aria-label="Sulje"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-neutral-950 flex items-center justify-center max-h-[65vh] overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.altText || project.title}
            priority={true}
            className="max-h-[65vh] w-auto object-contain mx-auto"
            wrapperClassName="w-full flex items-center justify-center max-h-[65vh]"
          />
        </div>

        <div className="p-6 bg-[#F7F9F7] border-t border-neutral-200/80 space-y-2">
          <h3 className="text-lg sm:text-xl font-bold text-[#1A211D]">{project.title}</h3>
          <p className="text-xs sm:text-sm text-[#556059] leading-relaxed">{project.description}</p>
          <div className="pt-2 flex items-center gap-2 text-[11px] text-[#556059]">
            <Info className="w-3.5 h-3.5 text-[#4CAF78]" />
            <span>Kuvitus edustaa Malistan Palvelun tarjoamia maanrakennusratkaisuja.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
