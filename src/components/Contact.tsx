import React from 'react';
import { Phone, Mail, MapPin, Building2, User, ShieldCheck } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';
import { ContactForm } from './ContactForm';
import { QuoteCalculator } from './QuoteCalculator';

interface ContactProps {
  initialSubject?: string;
  initialMessage?: string;
}

export const Contact: React.FC<ContactProps> = ({
  initialSubject,
  initialMessage,
}) => {
  const [prefilledSubject, setPrefilledSubject] = React.useState(initialSubject || '');
  const [prefilledMessage, setPrefilledMessage] = React.useState(initialMessage || '');

  const handlePreFill = (subject: string, details: string) => {
    setPrefilledSubject(subject);
    setPrefilledMessage(details);
  };

  return (
    <section id="yhteystiedot" className="py-24 bg-[#F7F9F7] text-[#1A211D] scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
            <span>Yhteystiedot & Tarjouspyyntö</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight">
            Ota yhteyttä
          </h2>
          <p className="text-base sm:text-lg text-[#556059]">
            Kerromme mielellämme lisää palveluistamme ja teemme veloituksettoman tarjouksen.
          </p>
        </div>

        {/* Top Direct Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={`tel:${COMPANY_DATA.phoneFormatted}`}
            className="flex items-center justify-center gap-3 p-5 rounded-3xl bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-base sm:text-lg transition-all shadow-[0_10px_25px_rgba(76,175,120,0.3)] active:scale-[0.99]"
          >
            <Phone className="w-5 h-5 text-white" />
            <span>Soita meille: {COMPANY_DATA.phone}</span>
          </a>

          <a
            href={`mailto:${COMPANY_DATA.primaryEmail}`}
            className="flex items-center justify-center gap-3 p-5 rounded-3xl bg-white/90 hover:bg-white border border-neutral-200/80 text-[#1A211D] font-bold text-base sm:text-lg transition-all shadow-xs active:scale-[0.99] truncate"
          >
            <Mail className="w-5 h-5 text-[#4CAF78] shrink-0" />
            <span className="truncate">Lähetä sähköpostia</span>
          </a>
        </div>

        {/* Main Grid: Info + Form + Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Company Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 space-y-6 shadow-sm">
              <div className="flex items-center gap-3 border-b border-neutral-200/70 pb-4">
                <div className="p-3 rounded-2xl bg-[#EEF7F1] text-[#4CAF78]">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A211D] uppercase tracking-wide">
                    {COMPANY_DATA.name}
                  </h3>
                  <p className="text-xs text-[#2E7D55] font-semibold">{COMPANY_DATA.businessType}</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* Osoite */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#4CAF78] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold text-[#556059] uppercase block">Osoite</span>
                    <p className="text-[#1A211D] font-medium mt-0.5">
                      {COMPANY_DATA.address.street}<br />
                      {COMPANY_DATA.address.postalCode} {COMPANY_DATA.address.city}<br />
                      {COMPANY_DATA.address.country}
                    </p>
                  </div>
                </div>

                {/* Y-Tunnus */}
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#4CAF78] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold text-[#556059] uppercase block">Y-tunnus</span>
                    <p className="text-[#2E7D55] font-bold font-mono mt-0.5 bg-[#EEF7F1] px-2.5 py-0.5 rounded-full inline-block border border-[#69C98F]/30">{COMPANY_DATA.yTunnus}</p>
                  </div>
                </div>

                {/* Yhteyshenkilö */}
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-[#4CAF78] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold text-[#556059] uppercase block">Yhteyshenkilö</span>
                    <p className="text-[#1A211D] font-semibold mt-0.5">{COMPANY_DATA.contactPerson}</p>
                  </div>
                </div>

                {/* Puhelin */}
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#4CAF78] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold text-[#556059] uppercase block">Puhelin</span>
                    <a
                      href={`tel:${COMPANY_DATA.phoneFormatted}`}
                      className="text-[#2E7D55] font-bold hover:text-[#4CAF78] transition-colors text-sm block mt-0.5"
                    >
                      {COMPANY_DATA.phone}
                    </a>
                  </div>
                </div>

                {/* Official Emails */}
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#4CAF78] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold text-[#556059] uppercase block">Viralliset sähköpostit</span>
                    <div className="mt-1 space-y-1">
                      <a
                        href={`mailto:${COMPANY_DATA.primaryEmail}`}
                        className="block text-[#4CAF78] hover:text-[#2E7D55] font-semibold text-xs underline"
                      >
                        {COMPANY_DATA.primaryEmail}
                      </a>
                      <a
                        href={`mailto:${COMPANY_DATA.secondaryEmail}`}
                        className="block text-[#4CAF78] hover:text-[#2E7D55] font-semibold text-xs underline"
                      >
                        {COMPANY_DATA.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200/70 flex items-center gap-3 text-xs text-[#556059]">
                <ShieldCheck className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <span>Palvelemme Kirkkonummella, Espoossa, Vantaalla, Helsingissä ja koko Länsi-Uudellamaalla.</span>
              </div>
            </div>
          </div>

          {/* Form & Calculator Column */}
          <div className="lg:col-span-7 space-y-8">
            <ContactForm
              initialSubject={prefilledSubject}
              initialMessage={prefilledMessage}
            />

            <QuoteCalculator
              onPreFillForm={handlePreFill}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
