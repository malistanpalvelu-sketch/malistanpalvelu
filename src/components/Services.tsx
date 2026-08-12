import React, { useState } from 'react';
import { ArrowUpRight, Check, Layers, Wrench, Shield, ArrowRight } from 'lucide-react';
import { SERVICES, EXTRA_SERVICES_LIST } from '../data/company';
import { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';
import { Image } from './Image';

interface ServicesProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleServiceQuote = (title: string) => {
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(title);
    }
    const contactSection = document.querySelector('#yhteystiedot');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="palvelut" className="py-24 bg-[#F7F9F7] text-[#1A211D] scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
            <span>Palvelutarjonta</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight">
            Palvelut
          </h2>
          <p className="text-lg sm:text-xl text-[#556059]">
            Monipuolista ja luotettavaa maanrakennusta sekä infrarakentamista.
          </p>
        </div>

        {/* 6 Core Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative bg-white/85 backdrop-blur-xl border border-white/90 hover:border-[#4CAF78]/50 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(76,175,120,0.15)] shadow-xs"
            >
              <div>
                {/* Image & Number */}
                <div className="relative h-56 overflow-hidden bg-[#F7F9F7]">
                  <Image
                    src={service.imageUrl}
                    alt={service.altText || `${service.title} - Malistan Palvelu`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    wrapperClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Number Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2E7D55] font-bold text-xs tracking-wider border border-white/80 shadow-sm">
                    {service.number}
                  </div>

                  <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 border border-white/80 text-[#1A211D] group-hover:bg-[#4CAF78] group-hover:text-white group-hover:border-[#4CAF78] transition-all shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-[#1A211D] group-hover:text-[#2E7D55] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#556059] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold text-[#4CAF78] group-hover:translate-x-1 transition-transform">
                <span>Lue lisää ja katso tiedot</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Detailed Service Breakdown Box */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-sm space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-200/80 pb-8">
            <div>
              <h3 className="text-2xl font-extrabold text-[#1A211D]">
                Tarkempi palveluerittely
              </h3>
              <p className="text-sm text-[#556059] mt-1">
                Ammattitaidolla toteutetut erikoistyöt pientalo- ja infrakohteisiin
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleServiceQuote('Yleinen maanrakennus')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-sm transition-all shadow-[0_4px_14px_rgba(76,175,120,0.3)] shrink-0 active:scale-95"
            >
              <span>Kysy kohteesi toteutuksesta</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Maanrakennus ja maansiirto */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#1A211D] font-bold text-lg">
                <div className="p-2 rounded-xl bg-[#EEF7F1] text-[#4CAF78]">
                  <Layers className="w-5 h-5" />
                </div>
                <h4>Maanrakennus ja maansiirto</h4>
              </div>
              <ul className="space-y-3">
                {EXTRA_SERVICES_LIST.maanrakennusJaMaansiirto.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[#556059] text-sm">
                    <div className="w-5 h-5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 flex items-center justify-center text-[#4CAF78] shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Muu maa- ja vesirakentaminen */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#1A211D] font-bold text-lg">
                <div className="p-2 rounded-xl bg-[#EEF7F1] text-[#4CAF78]">
                  <Wrench className="w-5 h-5" />
                </div>
                <h4>Muu maa- ja vesirakentaminen</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXTRA_SERVICES_LIST.muuMaaJaVesirakentaminen.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 text-[#1A211D] text-xs font-medium">
                    <Shield className="w-3.5 h-3.5 text-[#4CAF78] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectForQuote={(title) => handleServiceQuote(title)}
      />
    </section>
  );
};
