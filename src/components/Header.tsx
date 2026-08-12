import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';
import { SITE_IMAGES } from '../data/images';

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Prevent background page scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Etusivu', href: '#top' },
    { name: 'Palvelut', href: '#palvelut' },
    { name: 'Meistä', href: '#meista' },
    { name: 'Työkohteet', href: '#tyokohteet' },
    { name: 'Yhteystiedot', href: '#yhteystiedot' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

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
    <header
      id="main-header"
      className="fixed top-2 sm:top-4 inset-x-0 z-[99999] px-3 sm:px-6 transition-all duration-300 pointer-events-none"
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl md:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 pointer-events-auto ${
          mobileMenuOpen
            ? 'bg-white border border-neutral-200 shadow-xl'
            : isScrolled
            ? 'bg-white/85 backdrop-blur-2xl border border-white/90 shadow-[0_10px_35px_-5px_rgba(26,33,29,0.08),0_1px_3px_0_rgba(26,33,29,0.02)]'
            : 'bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#4CAF78] rounded-full py-0.5"
            aria-label="Malistan Palvelu Etusivu"
          >
            <div className="h-9 sm:h-10 w-auto rounded-xl overflow-hidden flex items-center justify-center bg-white border border-neutral-200/80 p-0.5 group-hover:border-[#4CAF78] transition-all shadow-sm group-hover:scale-105">
              <img
                src={SITE_IMAGES.logo.url}
                alt={SITE_IMAGES.logo.alt}
                className="h-full w-auto object-contain rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-extrabold tracking-wide text-[#1A211D] uppercase leading-none">
                MALISTAN
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] text-[#4CAF78] uppercase leading-tight mt-0.5">
                PALVELU
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2 bg-neutral-100/60 backdrop-blur-md p-1 rounded-full border border-neutral-200/50" aria-label="Päävalikko">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs lg:text-sm font-semibold text-[#556059] hover:text-[#1A211D] hover:bg-white px-3.5 py-1.5 rounded-full transition-all duration-200 focus:outline-none focus:text-[#1A211D]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_DATA.phoneFormatted}`}
              className="flex items-center gap-2 text-xs font-bold text-[#1A211D] bg-white hover:bg-[#EEF7F1] border border-neutral-200/80 px-3.5 py-2 rounded-full transition-all shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#4CAF78]" />
              <span>{COMPANY_DATA.phone}</span>
            </a>

            <a
              href="#yhteystiedot"
              onClick={(e) => {
                handleNavClick(e, '#yhteystiedot');
                if (onOpenQuoteModal) onOpenQuoteModal();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-xs tracking-wide transition-all duration-200 shadow-[0_4px_14px_rgba(76,175,120,0.3)] active:scale-95"
            >
              <span>Pyydä tarjous</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY_DATA.phoneFormatted}`}
              className="p-2 rounded-full bg-[#EEF7F1] text-[#2E7D55] border border-[#69C98F]/30 hover:bg-[#4CAF78] hover:text-white active:scale-95 transition-all"
              aria-label="Soita meille"
            >
              <Phone className="w-4 h-4 text-[#4CAF78]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#1A211D] bg-neutral-100 hover:bg-neutral-200 border border-neutral-200/80 focus:outline-none focus:ring-2 focus:ring-[#4CAF78] active:scale-95 transition-all"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Sulje valikko' : 'Avaa valikko'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#1A211D]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-3 top-[70px] bg-white/95 backdrop-blur-2xl rounded-3xl border border-neutral-200/90 shadow-2xl p-6 z-[99998] flex flex-col justify-between max-h-[80vh] overflow-y-auto pointer-events-auto animate-in fade-in duration-200">
          <div className="space-y-4">
            <nav className="flex flex-col space-y-1.5" aria-label="Mobiilivalikko">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F9F7] hover:bg-[#EEF7F1] text-base font-bold text-[#1A211D] transition-all active:scale-[0.98]"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#4CAF78]" />
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-neutral-200/80 space-y-2.5">
              <a
                href="#yhteystiedot"
                onClick={(e) => {
                  handleNavClick(e, '#yhteystiedot');
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-sm transition-all shadow-[0_4px_14px_rgba(76,175,120,0.3)] active:scale-98"
              >
                <span>Pyydä tarjous</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:${COMPANY_DATA.phoneFormatted}`}
                className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl bg-white border border-neutral-200 text-[#1A211D] font-semibold text-xs hover:bg-[#EEF7F1] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4CAF78]" />
                <span>Soita: {COMPANY_DATA.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_DATA.primaryEmail}`}
                className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl bg-white border border-neutral-200 text-[#1A211D] font-semibold text-xs truncate px-3 hover:bg-[#EEF7F1] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4CAF78] shrink-0" />
                <span className="truncate">{COMPANY_DATA.primaryEmail}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-neutral-200 text-center">
            <p className="text-xs text-[#556059] font-medium">
              {COMPANY_DATA.name} | Y-tunnus: {COMPANY_DATA.yTunnus}
            </p>
            <p className="text-[11px] text-[#556059]/80 mt-0.5">
              Seminaaritie 5, 02400 Kirkkonummi
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
