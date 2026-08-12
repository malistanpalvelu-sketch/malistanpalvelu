import React from 'react';
import { ShieldCheck, HardHat, CheckCircle2 } from 'lucide-react';

export const Safety: React.FC = () => {
  return (
    <section className="py-20 bg-[#F7F9F7] text-[#1A211D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
                <HardHat className="w-4 h-4 text-[#4CAF78]" />
                <span>Työmaan turvallisuus</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight">
                Turvallisuus ennen kaikkea.
              </h2>

              <p className="text-base sm:text-lg text-[#556059] leading-relaxed font-normal">
                Turvallinen työskentely on laadukkaan maanrakentamisen perusta. Suunnitelmallisuus, huolellisuus ja työmaan turvallisuuden huomioiminen ovat tärkeä osa toimintaamme.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 text-[#1A211D] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF78] shrink-0" />
                  <span>Ennakoiva suunnittelu</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 text-[#1A211D] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF78] shrink-0" />
                  <span>Nykyaikainen kalusto</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 text-[#1A211D] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF78] shrink-0" />
                  <span>Ympäristön huomiointi</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="p-8 rounded-3xl bg-[#EEF7F1] border border-[#69C98F]/30 text-center space-y-4 max-w-sm w-full shadow-2xs">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-white text-[#4CAF78] border border-[#69C98F]/30 flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#1A211D]">Nolla tapaturmaa</h3>
                <p className="text-xs text-[#556059] leading-relaxed">
                  Tavoitteenamme on turvallinen työmaa jokaiselle työntekijälle, asiakkaalle ja ohikulkijalle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
