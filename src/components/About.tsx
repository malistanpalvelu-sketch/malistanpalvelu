import React from 'react';
import { Building2, MapPin, User, Phone } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';

export const About: React.FC = () => {
  return (
    <section id="meista" className="py-24 bg-[#F7F9F7] text-[#1A211D] scroll-mt-20 relative overflow-hidden">
      {/* Subtle soft green ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#69C98F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Main Description Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
              <span>Tietoa yrityksestä</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight leading-tight">
              Malistan Palvelu
            </h2>

            <p className="text-base sm:text-lg text-[#556059] leading-relaxed font-normal">
              Malistan Palvelu on Kirkkonummella toimiva suomalainen yksityinen elinkeinonharjoittaja. Yrityksen toimialana on muu maa- ja vesirakentaminen. Haluamme olla luotettava ja joustava kumppani maanrakennuksen ja infrarakentamisen tarpeissa.
            </p>

            <p className="text-sm sm:text-base text-[#556059] leading-relaxed">
              Malistan Palvelu yhdistää vankan rehellisen työmoraalin, vahvan maaperätuntemuksen ja nykyaikaisen suomalaisen laatustandardin. Toimipaikkamme sijaitsee Kirkkonummella, ja palvelemme joustavasti koko Länsi-Uuttamaata ja pääkaupunkiseutua.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-3xl bg-white/85 backdrop-blur-md border border-neutral-200/80 flex items-start gap-3.5 shadow-xs">
                <div className="p-2.5 rounded-2xl bg-[#EEF7F1] text-[#4CAF78] shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A211D] text-sm">Ammattitaitoinen toteutus</h3>
                  <p className="text-xs text-[#556059] mt-1 leading-relaxed">
                    Yrittäjävetoinen, joustava ja henkilökohtainen palvelu jokaiseen kohteeseen.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white/85 backdrop-blur-md border border-neutral-200/80 flex items-start gap-3.5 shadow-xs">
                <div className="p-2.5 rounded-2xl bg-[#EEF7F1] text-[#4CAF78] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A211D] text-sm">Kirkkonummi & Lähialueet</h3>
                  <p className="text-xs text-[#556059] mt-1 leading-relaxed">
                    Tunnemme alueen maaperän ja olosuhteet perusteellisesti.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Official Company Info Card Column */}
          <div className="lg:col-span-5">
            <div className="p-8 sm:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-white/90 shadow-xl relative space-y-6">
              <div className="flex items-center gap-3 border-b border-neutral-200/80 pb-4">
                <div className="p-3 rounded-2xl bg-[#EEF7F1] text-[#4CAF78]">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A211D] uppercase tracking-wide">
                    Yritystiedot
                  </h3>
                  <p className="text-xs text-[#556059]">Viralliset rekisteritiedot</p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Yrityksen nimi:</span>
                  <span className="text-[#1A211D] font-bold text-right">{COMPANY_DATA.name}</span>
                </div>

                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Y-tunnus:</span>
                  <span className="text-[#2E7D55] font-extrabold text-right font-mono bg-[#EEF7F1] px-2.5 py-0.5 rounded-full border border-[#69C98F]/30">{COMPANY_DATA.yTunnus}</span>
                </div>

                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Yritysmuoto:</span>
                  <span className="text-[#1A211D] font-semibold text-right">{COMPANY_DATA.businessType}</span>
                </div>

                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Toimiala:</span>
                  <span className="text-[#1A211D] font-semibold text-right">{COMPANY_DATA.industry}</span>
                </div>

                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Osoite:</span>
                  <span className="text-[#1A211D] font-semibold text-right">
                    {COMPANY_DATA.address.street}<br />
                    {COMPANY_DATA.address.postalCode} {COMPANY_DATA.address.city}<br />
                    {COMPANY_DATA.address.country}
                  </span>
                </div>

                <div className="flex items-start justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-[#556059] font-medium">Yhteyshenkilö:</span>
                  <span className="text-[#1A211D] font-bold text-right">{COMPANY_DATA.contactPerson}</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#556059] font-medium">Sähköpostit:</span>
                  <div className="text-right space-y-1">
                    <a
                      href={`mailto:${COMPANY_DATA.primaryEmail}`}
                      className="block text-xs font-bold text-[#4CAF78] hover:text-[#2E7D55] underline"
                    >
                      {COMPANY_DATA.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${COMPANY_DATA.secondaryEmail}`}
                      className="block text-xs font-bold text-[#4CAF78] hover:text-[#2E7D55] underline"
                    >
                      {COMPANY_DATA.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${COMPANY_DATA.phoneFormatted}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-sm transition-all shadow-[0_4px_14px_rgba(76,175,120,0.3)] active:scale-95"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Soita: {COMPANY_DATA.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
