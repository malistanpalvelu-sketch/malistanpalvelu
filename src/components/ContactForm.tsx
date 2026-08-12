import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { QuoteFormData, FormSubmissionStatus } from '../types';
import { COMPANY_DATA } from '../data/company';

interface ContactFormProps {
  initialSubject?: string;
  initialMessage?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialSubject = '',
  initialMessage = '',
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    nimi: '',
    yritys: '',
    sahkoposti: '',
    puhelinnumero: '',
    aihe: initialSubject,
    viesti: initialMessage,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const [status, setStatus] = useState<FormSubmissionStatus>({ state: 'idle' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update initial subject/message if props change
  React.useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, aihe: initialSubject }));
    }
    if (initialMessage) {
      setFormData((prev) => ({ ...prev, viesti: initialMessage }));
    }
  }, [initialSubject, initialMessage]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof QuoteFormData, string>> = {};

    if (!formData.nimi.trim()) {
      newErrors.nimi = 'Syötä nimesi.';
    }

    if (!formData.sahkoposti.trim()) {
      newErrors.sahkoposti = 'Syötä sähköpostiosoitteesi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.sahkoposti.trim())) {
      newErrors.sahkoposti = 'Syötä voimassa oleva sähköpostiosoite (esim. nimi@osoite.fi).';
    }

    if (!formData.puhelinnumero.trim()) {
      newErrors.puhelinnumero = 'Syötä puhelinnumerosi.';
    } else if (formData.puhelinnumero.trim().length < 6) {
      newErrors.puhelinnumero = 'Tarkista puhelinnumero.';
    }

    if (!formData.viesti.trim()) {
      newErrors.viesti = 'Syötä viestin sisältö tai kuvaus kohteestasi.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof QuoteFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent double click

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setStatus({ state: 'submitting', message: 'Lähetetään...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        setStatus({
          state: 'success',
          message: 'Kiitos tarjouspyynnöstä! Viestisi on vastaanotettu. Olemme sinuun yhteydessä mahdollisimman pian.',
        });
        setFormData({
          nimi: '',
          yritys: '',
          sahkoposti: '',
          puhelinnumero: '',
          aihe: '',
          viesti: '',
        });
        setErrors({});
      } else {
        const errorMsg =
          result?.error ||
          'Viestin lähettäminen epäonnistui. Yritä uudelleen tai ota meihin yhteyttä puhelimitse.';
        setStatus({ state: 'error', message: errorMsg });
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setStatus({
        state: 'error',
        message: 'Viestin lähettäminen epäonnistui. Yritä uudelleen tai ota meihin yhteyttä puhelimitse.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="tarjouspyyntolomake" className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-3xl p-6 sm:p-8 shadow-sm relative text-[#1A211D]">
      <div className="mb-6 space-y-1">
        <h3 className="text-2xl font-extrabold text-[#1A211D]">Pyydä tarjous</h3>
        <p className="text-xs sm:text-sm text-[#556059]">
          Täytä alla oleva lomake, niin otamme sinuun yhteyttä mahdollisimman pian.
        </p>
      </div>

      {status.state === 'success' && (
        <div className="p-5 rounded-2xl bg-[#EEF7F1] border border-[#69C98F]/40 text-[#2E7D55] mb-6 flex items-start gap-3 animate-in fade-in duration-300">
          <CheckCircle2 className="w-5 h-5 text-[#4CAF78] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm">Tarjouspyyntö lähetetty!</h4>
            <p className="text-xs text-[#556059]">{status.message}</p>
          </div>
        </div>
      )}

      {status.state === 'error' && (
        <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 mb-6 flex items-start gap-3 animate-in fade-in duration-300">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm">Lähetys epäonnistui</h4>
            <p className="text-xs text-amber-800">{status.message}</p>
            <p className="text-xs font-semibold text-[#1A211D] pt-1">
              Voit myös soittaa suoraan yrittäjälle: <a href={`tel:${COMPANY_DATA.phoneFormatted}`} className="underline text-[#2E7D55] font-bold">{COMPANY_DATA.phone}</a>
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Nimi & Yritys */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="nimi" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
              Nimi <span className="text-[#4CAF78]">*</span>
            </label>
            <input
              type="text"
              id="nimi"
              name="nimi"
              value={formData.nimi}
              onChange={handleChange}
              placeholder="Matti Meikäläinen"
              disabled={isSubmitting}
              className={`w-full p-3.5 rounded-2xl bg-[#F7F9F7] border ${
                errors.nimi ? 'border-amber-400 focus:border-amber-500' : 'border-neutral-200/80 focus:border-[#4CAF78]'
              } text-[#1A211D] placeholder-[#556059]/50 focus:outline-none focus:bg-white text-xs sm:text-sm transition-all focus:ring-2 focus:ring-[#4CAF78]/15`}
            />
            {errors.nimi && <p className="text-xs text-amber-700 mt-1 font-semibold">{errors.nimi}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="yritys" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
              Yritys <span className="text-[#556059] text-[10px] lowercase">(valinnainen)</span>
            </label>
            <input
              type="text"
              id="yritys"
              name="yritys"
              value={formData.yritys}
              onChange={handleChange}
              placeholder="Yritys Oy"
              disabled={isSubmitting}
              className="w-full p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/80 text-[#1A211D] placeholder-[#556059]/50 focus:outline-none focus:border-[#4CAF78] focus:bg-white text-xs sm:text-sm transition-all focus:ring-2 focus:ring-[#4CAF78]/15"
            />
          </div>
        </div>

        {/* Sähköposti & Puhelinnumero */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="sahkoposti" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
              Sähköposti <span className="text-[#4CAF78]">*</span>
            </label>
            <input
              type="email"
              id="sahkoposti"
              name="sahkoposti"
              value={formData.sahkoposti}
              onChange={handleChange}
              placeholder="matti@esimerkki.fi"
              disabled={isSubmitting}
              className={`w-full p-3.5 rounded-2xl bg-[#F7F9F7] border ${
                errors.sahkoposti ? 'border-amber-400 focus:border-amber-500' : 'border-neutral-200/80 focus:border-[#4CAF78]'
              } text-[#1A211D] placeholder-[#556059]/50 focus:outline-none focus:bg-white text-xs sm:text-sm transition-all focus:ring-2 focus:ring-[#4CAF78]/15`}
            />
            {errors.sahkoposti && <p className="text-xs text-amber-700 mt-1 font-semibold">{errors.sahkoposti}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="puhelinnumero" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
              Puhelinnumero <span className="text-[#4CAF78]">*</span>
            </label>
            <input
              type="tel"
              id="puhelinnumero"
              name="puhelinnumero"
              value={formData.puhelinnumero}
              onChange={handleChange}
              placeholder="+358 40 1234567"
              disabled={isSubmitting}
              className={`w-full p-3.5 rounded-2xl bg-[#F7F9F7] border ${
                errors.puhelinnumero ? 'border-amber-400 focus:border-amber-500' : 'border-neutral-200/80 focus:border-[#4CAF78]'
              } text-[#1A211D] placeholder-[#556059]/50 focus:outline-none focus:bg-white text-xs sm:text-sm transition-all focus:ring-2 focus:ring-[#4CAF78]/15`}
            />
            {errors.puhelinnumero && <p className="text-xs text-amber-700 mt-1 font-semibold">{errors.puhelinnumero}</p>}
          </div>
        </div>

        {/* Aihe */}
        <div className="space-y-1">
          <label htmlFor="aihe" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
            Aihe / Palvelualue
          </label>
          <select
            id="aihe"
            name="aihe"
            value={formData.aihe}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/80 text-[#1A211D] focus:outline-none focus:border-[#4CAF78] focus:bg-white text-xs sm:text-sm transition-all focus:ring-2 focus:ring-[#4CAF78]/15"
          >
            <option value="">Valitse aihe tai kirjoita alle</option>
            <option value="Maanrakennus">Maanrakennus & Tontin esirakennus</option>
            <option value="Kaivuutyöt">Kaivuutyöt & Kaapeliojitukset</option>
            <option value="Maansiirto">Maansiirto & Maamassat</option>
            <option value="Pohjarakentaminen">Pohjarakentaminen & Perustukset</option>
            <option value="Infrarakentaminen">Infrarakentaminen & Tiet</option>
            <option value="Maa- ja vesirakentaminen">Salaojitukset & Hulevesijärjestelmät</option>
            <option value="Muu tarjouspyyntö">Muu tarjouspyyntö</option>
          </select>
        </div>

        {/* Viesti */}
        <div className="space-y-1">
          <label htmlFor="viesti" className="block text-xs font-bold text-[#1A211D] uppercase tracking-wider">
            Viesti <span className="text-[#4CAF78]">*</span>
          </label>
          <textarea
            id="viesti"
            name="viesti"
            rows={4}
            value={formData.viesti}
            onChange={handleChange}
            placeholder="Kuvaile kohdettasi, sijaintia (esim. Kirkkonummi), aikataulua tai toivomiasi maarakennustöitä..."
            disabled={isSubmitting}
            className={`w-full p-3.5 rounded-2xl bg-[#F7F9F7] border ${
              errors.viesti ? 'border-amber-400 focus:border-amber-500' : 'border-neutral-200/80 focus:border-[#4CAF78]'
            } text-[#1A211D] placeholder-[#556059]/50 focus:outline-none focus:bg-white text-xs sm:text-sm resize-y transition-all focus:ring-2 focus:ring-[#4CAF78]/15`}
          />
          {errors.viesti && <p className="text-xs text-amber-700 mt-1 font-semibold">{errors.viesti}</p>}
        </div>

        {/* Privacy Note */}
        <p className="text-[11px] text-[#556059]">
          Lähettämällä lomakkeen hyväksyt, että käsittelemme antamiasi tietoja tarjouspyyntöön vastaamista varten. Tietojasi ei luovuteta kolmansille osapuolille.
        </p>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-base tracking-wide transition-all duration-200 shadow-[0_6px_20px_rgba(76,175,120,0.35)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Lähetetään...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Lähetä viesti</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
