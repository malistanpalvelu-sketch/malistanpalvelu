import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { COMPANY_DATA } from '../data/company';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative w-full max-w-3xl bg-white/95 backdrop-blur-2xl border border-white/90 rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-[#1A211D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 bg-white border-b border-neutral-200/80">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-2xl bg-[#EEF7F1] text-[#4CAF78]">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h3 id="privacy-modal-title" className="text-xl font-bold text-[#1A211D]">
              Tietosuojaseloste
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#556059] hover:text-[#1A211D] hover:bg-neutral-100 transition-colors"
            aria-label="Sulje"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#556059] leading-relaxed">
          <p className="text-xs text-[#2E7D55] font-bold bg-[#EEF7F1] px-3 py-1.5 rounded-full inline-block">
            Päivitetty: {new Date().getFullYear()} — EU:n yleisen tietosuoja-asetuksen (GDPR) mukainen seloste
          </p>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">1. Rekisterinpitäjä</h4>
            <p>
              <strong>{COMPANY_DATA.name}</strong> ({COMPANY_DATA.businessType})<br />
              Y-tunnus: {COMPANY_DATA.yTunnus}<br />
              Osoite: {COMPANY_DATA.address.street}, {COMPANY_DATA.address.postalCode} {COMPANY_DATA.address.city}, {COMPANY_DATA.address.country}<br />
              Sähköposti: {COMPANY_DATA.primaryEmail} / {COMPANY_DATA.secondaryEmail}<br />
              Puhelin: {COMPANY_DATA.phone}
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">2. Kerättävät henkilötiedot ja niiden lähde</h4>
            <p>
              Keräämme tietoja, jotka käyttäjä syöttää verkkosivuston yhteydenotto- ja tarjouspyyntölomakkeella:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[#556059]">
              <li>Nimi</li>
              <li>Yrityksen nimi (mikäli ilmoitettu)</li>
              <li>Sähköpostiosoite</li>
              <li>Puhelinnumero</li>
              <li>Aihe ja tarjouspyynnön / viestin sisältö</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">3. Henkilötietojen käsittelyn tarkoitus ja oikeusperuste</h4>
            <p>
              Tietoja käsitellään tarjouspyyntöihin vastaamista, asiakaspalvelua, tarjousten laatimista ja mahdollista maarakennussopimuksen täytäntöönpanoa varten. Oikeusperusteena on rekisteröidyn pyynnöstä suoritettavat toimenpiteet sekä rekisterinpitäjän oikeutettu etu asiakassuhteen hoitamisessa.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">4. Tietojen säilytysaika</h4>
            <p>
              Säilytämme yhteydenottotietoja vain niin kauan kuin se on tarpeen tarjouspyynnön käsittelemiseksi tai lainsäädännön (kuten kirjanpitolain) edellyttämän ajan.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">5. Tietojen luovutukset ja siirrot</h4>
            <p>
              Henkilötietoja ei luovuteta kolmansille osapuolille markkinointitarkoituksiin. Tietoja käsitellään luottamuksellisesti. Sähköpostiviestien välityksessä käytetään turvallista sähköpostipalvelua (Resend).
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[#1A211D]">6. Rekisteröidyn oikeudet</h4>
            <p>
              Sinulla on oikeus tarkastaa itseäsi koskevat henkilötiedot, vaatia virheellisen tiedon oikaisua tai tietojen poistamista. Voit lähettää pyynnön sähköpostitse osoitteeseen: <strong>{COMPANY_DATA.primaryEmail}</strong>.
            </p>
          </section>
        </div>

        <div className="p-4 bg-[#F7F9F7] border-t border-neutral-200/80 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm"
          >
            Selvä
          </button>
        </div>
      </div>
    </div>
  );
};
