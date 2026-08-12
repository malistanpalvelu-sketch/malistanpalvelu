import React from 'react';
import { ShieldCheck, Award, Lock, Zap } from 'lucide-react';
import { VALUE_BLOCKS } from '../data/company';
import { SITE_IMAGES } from '../data/images';
import { Image } from './Image';

export const Introduction: React.FC = () => {
  const icons = [
    <ShieldCheck key="1" className="w-5 h-5 text-[#4CAF78]" />,
    <Award key="2" className="w-5 h-5 text-[#4CAF78]" />,
    <Lock key="3" className="w-5 h-5 text-[#4CAF78]" />,
    <Zap key="4" className="w-5 h-5 text-[#4CAF78]" />,
  ];

  return (
    <section id="esittely" className="py-24 bg-[#F7F9F7] text-[#1A211D] scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
              <span>Esittely</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A211D] tracking-tight leading-tight">
              Luotettava kumppani{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D55] to-[#4CAF78]">
                maanrakentamiseen
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#556059] leading-relaxed font-normal">
              Malistan Palvelu on suomalainen yksityinen elinkeinonharjoittaja, jonka toimialana on muu maa- ja vesirakentaminen. Tavoitteemme on tarjota laadukasta, turvallista ja joustavaa palvelua erilaisiin maanrakennuksen ja infrarakentamisen tarpeisiin.
            </p>

            <div className="p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-neutral-200/70 text-[#556059] text-sm leading-relaxed shadow-sm">
              Toimipaikkamme sijaitsee Kirkkonummella, ja palvelemme joustavasti koko Kirkkonummen aluetta sekä muuta pääkaupunkiseutua ja Länsi-Uuttamaata.
            </div>

            {/* Value Blocks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {VALUE_BLOCKS.map((block, idx) => (
                <div
                  key={block.title}
                  className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-neutral-200/80 hover:border-[#4CAF78]/60 transition-all duration-300 group shadow-xs hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-[#EEF7F1] border border-[#69C98F]/20 group-hover:bg-[#4CAF78]/15 transition-colors">
                      {icons[idx]}
                    </div>
                    <h3 className="font-bold text-[#1A211D] text-xs sm:text-sm tracking-wider uppercase">
                      {block.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#556059] pl-11">
                    {block.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-200/80 shadow-xl group bg-white">
              <Image
                src={SITE_IMAGES.intro.url}
                alt={SITE_IMAGES.intro.alt}
                className="w-full h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                wrapperClassName="w-full h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A211D]/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 border border-white/80 backdrop-blur-xl shadow-lg text-[#1A211D]">
                <div className="flex items-center justify-between text-xs font-bold text-[#2E7D55] uppercase tracking-wider mb-1">
                  <span>Toimipaikka</span>
                  <span>Kirkkonummi</span>
                </div>
                <p className="text-[#1A211D] font-bold text-xs sm:text-sm mt-1">
                  Y-tunnus: 3456470-1 | Muu maa- ja vesirakentaminen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
