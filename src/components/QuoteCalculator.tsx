import React, { useState } from 'react';
import { Calculator, ArrowRight, Info } from 'lucide-react';

interface QuoteCalculatorProps {
  onPreFillForm: (subject: string, details: string) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ onPreFillForm }) => {
  const [projectType, setProjectType] = useState<string>('Omakotitalon pohjatyöt');
  const [areaSize, setAreaSize] = useState<number>(150);
  const [soilType, setSoilType] = useState<string>('Sora / Hieta');
  const [needsHauling, setNeedsHauling] = useState<boolean>(true);
  const [needsDrainage, setNeedsDrainage] = useState<boolean>(true);

  const handleApplyToForm = () => {
    const subject = `Tarjouspyyntö: ${projectType} (${areaSize} m²)`;
    const details = `Maanrakennuksen tarkemmat tiedot lasketusta kohteesta:
• Projektityyppi: ${projectType}
• Arvioitu pinta-ala / pituus: ${areaSize} m²
• Maaperätyyppi: ${soilType}
• Maamassojen poisviennin tarve: ${needsHauling ? 'Kyllä' : 'Ei'}
• Salaojituksen / hulevesijärjestelmän tarve: ${needsDrainage ? 'Kyllä' : 'Ei'}

Pyydän tarjousta ja yhteydenottoa kohteeni katselmusta varten.`;

    onPreFillForm(subject, details);

    const contactForm = document.querySelector('#tarjouspyyntolomake');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-sm space-y-6 text-[#1A211D]">
      <div className="flex items-center gap-3 border-b border-neutral-200/70 pb-4">
        <div className="p-3 rounded-2xl bg-[#EEF7F1] text-[#4CAF78]">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#1A211D]">
            Tarjouslaskuri & Projektikartoitus
          </h3>
          <p className="text-xs text-[#556059]">
            Arvioi kohteesi laajuus ja siirrä tiedot suoraan tarjouspyyntöön
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
        {/* Project Type */}
        <div className="space-y-2">
          <label className="block font-bold text-[#1A211D]">Valitse työn tyyppi:</label>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full p-3 rounded-2xl bg-[#F7F9F7] border border-neutral-200/80 text-[#1A211D] focus:outline-none focus:border-[#4CAF78] focus:bg-white transition-all focus:ring-2 focus:ring-[#4CAF78]/15 text-xs sm:text-sm"
          >
            <option value="Omakotitalon pohjatyöt">Omakotitalon / vapaa-ajan asunnon pohjatyöt</option>
            <option value="Salaojitus ja kuivatus">Salaojitus ja kiinteistön kuivatus</option>
            <option value="Kaivuutyöt ja tonttijohdot">Kaivuutyöt ja tonttijohdot</option>
            <option value="Maansiirto ja tontin tasaus">Maansiirto ja tontin muotoilu</option>
            <option value="Kulkuväylän ja pihan esirakennus">Pihan / teiden esirakennus</option>
            <option value="Muu maa- ja vesirakentaminen">Muu maa- ja vesirakentaminen</option>
          </select>
        </div>

        {/* Estimated Area / Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block font-bold text-[#1A211D]">Arvioitu pinta-ala / pituus:</label>
            <span className="text-[#2E7D55] bg-[#EEF7F1] px-2.5 py-0.5 rounded-full border border-[#69C98F]/30 font-mono font-bold text-xs">{areaSize} m²</span>
          </div>
          <input
            type="range"
            min="20"
            max="1000"
            step="10"
            value={areaSize}
            onChange={(e) => setAreaSize(Number(e.target.value))}
            className="w-full accent-[#4CAF78] cursor-pointer h-2 bg-neutral-200 rounded-lg mt-2"
          />
          <div className="flex justify-between text-[11px] text-[#556059] font-mono">
            <span>20 m²</span>
            <span>500 m²</span>
            <span>1000+ m²</span>
          </div>
        </div>

        {/* Soil Type */}
        <div className="space-y-2">
          <label className="block font-bold text-[#1A211D]">Tontin / maaperän tyyppi:</label>
          <select
            value={soilType}
            onChange={(e) => setSoilType(e.target.value)}
            className="w-full p-3 rounded-2xl bg-[#F7F9F7] border border-neutral-200/80 text-[#1A211D] focus:outline-none focus:border-[#4CAF78] focus:bg-white transition-all focus:ring-2 focus:ring-[#4CAF78]/15 text-xs sm:text-sm"
          >
            <option value="Sora / Hieta / Hiekka">Sora / Hieta / Hiekka</option>
            <option value="Savi / Siltti">Savi / Siltti</option>
            <option value="Kallio / Louhikko">Kallio / Kivettynyt maaperä</option>
            <option value="Peltomaa / Multamaa">Peltomaa / Pintamulta</option>
            <option value="Ei varmaa tietoa">Ei varmaa tietoa (Kartoitetaan)</option>
          </select>
        </div>

        {/* Checkbox Options */}
        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 text-[#1A211D] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={needsHauling}
              onChange={(e) => setNeedsHauling(e.target.checked)}
              className="w-4 h-4 rounded accent-[#4CAF78]"
            />
            <span>Tarvitaan maamassojen poiskuljetus</span>
          </label>

          <label className="flex items-center gap-3 text-[#1A211D] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={needsDrainage}
              onChange={(e) => setNeedsDrainage(e.target.checked)}
              className="w-4 h-4 rounded accent-[#4CAF78]"
            />
            <span>Mukaan salaojitus tai hulevesiputkitus</span>
          </label>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 flex items-start gap-3 text-xs text-[#556059]">
        <Info className="w-4 h-4 text-[#4CAF78] shrink-0 mt-0.5" />
        <span>
          Laskuri muodostaa esitiedot tarjouspyyntöösi. Malistan Palvelu tekee aina tarkan kohdekohtaisen arvion ja tarjouksen veloituksetta.
        </span>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={handleApplyToForm}
          className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-sm tracking-wide transition-all shadow-[0_4px_14px_rgba(76,175,120,0.3)] active:scale-[0.99]"
        >
          <span>Siirrä tiedot tarjouspyyntölomakkeelle</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
};
