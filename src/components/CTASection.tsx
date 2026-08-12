import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';

interface CTASectionProps {
  onOpenQuoteModal?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenQuoteModal }) => {
  const scrollToContact = () => {
    const el = document.querySelector('#yhteystiedot');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#F7F9F7] text-[#1A211D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-[#EEF7F1] to-white border border-[#69C98F]/30 text-center space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
            <span>Valmiina aloittamaan?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight leading-tight">
            Onko sinulla maanrakennuksen tarve?
          </h2>

          <p className="text-base sm:text-lg text-[#556059] font-normal max-w-xl mx-auto">
            Ota yhteyttä ja kerro meille projektistasi. Teemme selkeän ja kilpailukykyisen tarjouksen.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                scrollToContact();
                if (onOpenQuoteModal) onOpenQuoteModal();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-base tracking-wide transition-all shadow-[0_10px_25px_rgba(76,175,120,0.3)] active:scale-[0.98]"
            >
              <span>Pyydä tarjous</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href={`tel:${COMPANY_DATA.phoneFormatted}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#F7F9F7] text-[#1A211D] font-bold text-base border border-neutral-200/80 transition-all shadow-2xs active:scale-[0.98]"
            >
              <Phone className="w-4 h-4 text-[#4CAF78]" />
              <span>Soita: {COMPANY_DATA.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
