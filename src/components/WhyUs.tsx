import React from 'react';
import { PRINCIPLES } from '../data/company';
import { ShieldCheck, Target, HeartHandshake, Zap } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const principleIcons = [
    <HeartHandshake key="1" className="w-6 h-6 text-[#4CAF78]" />,
    <Target key="2" className="w-6 h-6 text-[#4CAF78]" />,
    <ShieldCheck key="3" className="w-6 h-6 text-[#4CAF78]" />,
    <Zap key="4" className="w-6 h-6 text-[#4CAF78]" />,
  ];

  return (
    <section className="py-24 bg-[#F7F9F7] text-[#1A211D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
            <span>Toimintatapamme</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight">
            Miksi Malistan Palvelu?
          </h2>
          <p className="text-base sm:text-lg text-[#556059]">
            Arvomme ohjaavat jokaisen maarakennus- ja infratyömaan toteutusta.
          </p>
        </div>

        {/* 4 Large Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.number}
              className="p-8 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 hover:border-[#4CAF78]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xs hover:shadow-[0_20px_40px_-15px_rgba(76,175,120,0.15)]"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#2E7D55]">
                    {item.number}
                  </span>
                  <div className="p-3 rounded-2xl bg-[#EEF7F1] border border-[#69C98F]/20 group-hover:bg-[#4CAF78]/15 transition-colors">
                    {principleIcons[idx]}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#1A211D] tracking-wide uppercase group-hover:text-[#2E7D55] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#556059] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-200/70 flex items-center gap-2 text-xs font-bold text-[#2E7D55]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF78]" />
                <span>Malistan Palvelu -lupaus</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
