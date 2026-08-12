import React from 'react';
import { Phone, Mail, MapPin, ChevronRight, ShieldCheck, FileText } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';
import { SITE_IMAGES } from '../data/images';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenCookies: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenCookies }) => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Etusivu', href: '#top' },
    { name: 'Palvelut', href: '#palvelut' },
    { name: 'Meistä', href: '#meista' },
    { name: 'Työkohteet', href: '#tyokohteet' },
    { name: 'Yhteystiedot', href: '#yhteystiedot' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white text-[#556059] border-t border-neutral-200/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, '#top')}
              className="flex items-center gap-3 inline-block group"
              aria-label="Malistan Palvelu Etusivu"
            >
              <div className="h-11 w-auto rounded-xl overflow-hidden flex items-center justify-center bg-white border border-neutral-200 p-0.5 group-hover:border-[#4CAF78] transition-all shadow-xs group-hover:scale-105">
                <img
                  src={SITE_IMAGES.logo.url}
                  alt={SITE_IMAGES.logo.alt}
                  className="h-full w-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-wide text-[#1A211D] uppercase leading-none">
                  MALISTAN
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-[#4CAF78] uppercase leading-tight mt-0.5">
                  PALVELU
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#556059] leading-relaxed max-w-sm">
              {COMPANY_DATA.name} — Maanrakennuksen ja infrarakentamisen luotettava kumppani Kirkkonummella ja pääkaupunkiseudulla.
            </p>

            <div className="pt-2 text-xs font-semibold text-[#556059] space-y-1">
              <p>Yritysmuoto: {COMPANY_DATA.businessType}</p>
              <p>Y-tunnus: <span className="text-[#2E7D55] font-mono font-bold">{COMPANY_DATA.yTunnus}</span></p>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A211D] border-b border-neutral-200/80 pb-2">
              Sivukartta
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-[#556059] hover:text-[#1A211D] transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#4CAF78] group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A211D] border-b border-neutral-200/80 pb-2">
              Yhteystiedot
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#4CAF78] shrink-0 mt-0.5" />
                <span className="text-[#556059]">
                  {COMPANY_DATA.name}<br />
                  {COMPANY_DATA.address.street}, {COMPANY_DATA.address.postalCode} {COMPANY_DATA.address.city}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <a
                  href={`tel:${COMPANY_DATA.phoneFormatted}`}
                  className="text-[#1A211D] hover:text-[#4CAF78] font-bold transition-colors"
                >
                  {COMPANY_DATA.contactPerson} ({COMPANY_DATA.phone})
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#4CAF78] shrink-0 mt-0.5" />
                <div className="space-y-1">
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
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-neutral-200/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#556059]">
          <p>© {currentYear} Malistan Palvelu. Kaikki oikeudet pidätetään.</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#1A211D] transition-colors flex items-center gap-1 focus:outline-none"
            >
              <FileText className="w-3.5 h-3.5 text-[#4CAF78]" />
              <span>Tietosuojaseloste</span>
            </button>

            <button
              type="button"
              onClick={onOpenCookies}
              className="hover:text-[#1A211D] transition-colors flex items-center gap-1 focus:outline-none"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#4CAF78]" />
              <span>Evästekäytäntö</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
