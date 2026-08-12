import React, { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';

interface CookieModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CookieModal: React.FC<CookieModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl border border-white/90 rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-[#1A211D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 bg-white border-b border-neutral-200/80">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-2xl bg-[#EEF7F1] text-[#4CAF78]">
              <Cookie className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-[#1A211D]">Evästekäytäntö</h3>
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

        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#556059] leading-relaxed">
          <p>
            Malistan Palvelu ({COMPANY_DATA.name}) kunnioittaa sivuston kävijöiden yksityisyyttä. Verkkosivustomme käyttää vain välttämättömiä evästeitä ja teknisiä toimintoja sivuston perustoimintojen, kuten lomakkeiden ja suorituskyvyn takaamiseksi.
          </p>

          <h4 className="font-bold text-[#1A211D] text-sm pt-2">Välttämättömät evästeet</h4>
          <p>
            Välttämättömät evästeet ja paikallinen muisti mahdollistavat verkkosivuston selaamisen ja turvallisen käytön, kuten yhteydenottolomakkeen toiminnan ja evästesuostumuksen muistamisen.
          </p>

          <h4 className="font-bold text-[#1A211D] text-sm pt-2">Seuranta ja kolmannen osapuolen evästeet</h4>
          <p>
            Sivustolla ei käytetä ilman suostumusta kolmannen osapuolen kaupallisia seurantatagjeja tai kohdennettua mainontaa.
          </p>
        </div>

        <div className="p-4 bg-[#F7F9F7] border-t border-neutral-200/80 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm"
          >
            Ymmärrän
          </button>
        </div>
      </div>
    </div>
  );
};

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('malistan_cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('malistan_cookie_consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-40 p-5 rounded-3xl bg-white/95 border border-white/90 shadow-2xl backdrop-blur-2xl text-[#1A211D] space-y-3 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-2xl bg-[#EEF7F1] text-[#4CAF78] shrink-0 mt-0.5">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-xs sm:text-sm text-[#1A211D]">Evästeet ja yksityisyys</h4>
          <p className="text-xs text-[#556059] leading-relaxed">
            Käytämme vain välttämättömiä evästeitä varmistaaksemme verkkosivuston ja tarjouspyyntölomakkeen sujuvan toiminnan.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={acceptCookies}
          className="px-4 py-2 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-xs transition-colors shadow-sm"
        >
          Hyväksy välttämättömät
        </button>
      </div>
    </div>
  );
};
