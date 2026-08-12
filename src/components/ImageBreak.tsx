import React from 'react';
import { HardHat } from 'lucide-react';
import { SITE_IMAGES } from '../data/images';
import { Image } from './Image';

export const ImageBreak: React.FC = () => {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-[#F7F9F7]">
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={SITE_IMAGES.imageBreak.url}
          alt={SITE_IMAGES.imageBreak.alt}
          className="w-full h-full object-cover object-center filter brightness-90 contrast-[1.02]"
          wrapperClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F9F7] via-black/20 to-[#F7F9F7]/70 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6 p-8 sm:p-12 rounded-3xl bg-white/80 backdrop-blur-2xl border border-white/90 shadow-2xl">
          <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-[#EEF7F1] border border-[#69C98F]/30 text-[#4CAF78] mb-2 shadow-xs">
            <HardHat className="w-7 h-7 text-[#4CAF78]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A211D] tracking-tight leading-tight">
            &ldquo;Hyvä työ alkaa vahvasta pohjasta.&rdquo;
          </h2>

          <p className="text-base sm:text-lg text-[#556059] font-normal max-w-xl mx-auto">
            Ammattitaitoista maarakentamista ja infrarakentamista sovitussa aikataulussa. Varmistamme jokaisen kohteen laadun alusta loppuun.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-bold text-[#2E7D55] uppercase tracking-wider">
            <span>Kirkkonummi</span>
            <span className="text-[#4CAF78]">•</span>
            <span>Espoo</span>
            <span className="text-[#4CAF78]">•</span>
            <span>Helsinki</span>
            <span className="text-[#4CAF78]">•</span>
            <span>Vantaa</span>
          </div>
        </div>
      </div>
    </section>
  );
};
