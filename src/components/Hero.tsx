import React from 'react';
import { ArrowRight, ChevronDown, CheckCircle2, MapPin, Phone, Shield } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';
import { SITE_IMAGES } from '../data/images';
import { Image } from './Image';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[94vh] flex items-center justify-center bg-[#F7F9F7] overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
      {/* Cinematic Background Image with Light Scandinavian Glass Gradients */}
      <div className="absolute inset-0 z-0">
        <Image
          src={SITE_IMAGES.hero.url}
          alt={SITE_IMAGES.hero.alt}
          priority={true}
          className="w-full h-full object-cover object-center scale-105 filter brightness-95 contrast-[1.03] animate-fade-in"
          wrapperClassName="w-full h-full"
        />
        {/* Soft, light glass gradient layers for exceptional readability without heavy dark blocks */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F9F7] via-[#F7F9F7]/70 to-[#F7F9F7]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F9F7]/95 via-[#F7F9F7]/80 to-transparent" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Top Micro Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-white/90 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4CAF78] animate-pulse" />
              <span className="text-xs font-bold tracking-wider text-[#2E7D55] uppercase">
                Maanrakennus & Infrarakentaminen Kirkkonummi
              </span>
            </div>

            {/* Main H1 Title - Confident, editorial, architectural */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#1A211D] tracking-tight leading-[1.08]">
              Vahva pohja{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D55] via-[#4CAF78] to-[#69C98F]">
                jokaiselle projektille.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-2xl font-normal text-[#556059] leading-relaxed max-w-2xl">
              {COMPANY_DATA.secondaryTagline}
            </p>

            {/* Quick Key Specs Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1 text-[#1A211D] text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/60 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <span>Kotimainen Yrittäjä</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/60 shadow-2xs">
                <Shield className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <span>Y-tunnus: {COMPANY_DATA.yTunnus}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/60 shadow-2xs">
                <MapPin className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <span>Kirkkonummi & Uusimaa</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#yhteystiedot"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#yhteystiedot');
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-base tracking-wide transition-all duration-200 shadow-[0_10px_25px_rgba(76,175,120,0.35)] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#4CAF78]"
              >
                <span>Pyydä tarjous</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#palvelut"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#palvelut');
                }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/90 hover:bg-white text-[#1A211D] font-bold text-base border border-neutral-200/80 transition-all duration-200 backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
              >
                <span>Tutustu palveluihin</span>
              </a>

              <a
                href={`tel:${COMPANY_DATA.phoneFormatted}`}
                className="sm:hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-[#4CAF78]" />
                <span>Soita {COMPANY_DATA.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => scrollToSection('#esittely')}
          className="flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-[#556059] hover:text-[#4CAF78] focus:outline-none transition-colors"
          aria-label="Siirry esittelyyn"
        >
          <span>Lue lisää</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#4CAF78]" />
        </button>
      </div>
    </section>
  );
};
