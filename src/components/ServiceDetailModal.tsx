import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, HardHat } from 'lucide-react';
import { ServiceItem } from '../types';
import { COMPANY_DATA } from '../data/company';
import { Image } from './Image';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectForQuote,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl border border-white/90 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-[#1A211D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between p-6 bg-white border-b border-neutral-200/80">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#2E7D55] bg-[#EEF7F1] px-3 py-1 rounded-full border border-[#69C98F]/30">{service.number}</span>
            <h3 id="modal-title" className="text-xl font-bold text-[#1A211D]">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#556059] hover:text-[#1A211D] hover:bg-neutral-100 transition-colors focus:outline-none"
            aria-label="Sulje"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 border border-neutral-200/80 bg-neutral-100">
            <Image
              src={service.imageUrl}
              alt={service.altText || service.title}
              priority={true}
              className="w-full h-full object-cover"
              wrapperClassName="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-semibold text-white">
              <HardHat className="w-4 h-4 text-[#4CAF78]" />
              <span>Malistan Palvelu — Kirkkonummi</span>
            </div>
          </div>

          <p className="text-[#556059] text-sm sm:text-base leading-relaxed">
            {service.fullDescription}
          </p>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2E7D55]">
              Palvelun keskeiset työvaiheet ja ratkaisut:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70">
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF78] shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-[#1A211D]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-medium leading-relaxed">
            Pyydä tarjous kohteellesi! Kartoitamme tarpeesi veloituksetta ja teemme selkeän, kiinteän tarjouksen.
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-[#F7F9F7] border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={`tel:${COMPANY_DATA.phoneFormatted}`}
            className="text-xs font-bold text-[#556059] hover:text-[#2E7D55] flex items-center gap-2"
          >
            <span>Kysyttävää? Soita: {COMPANY_DATA.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onSelectForQuote(service.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4CAF78] hover:bg-[#2E7D55] text-white font-bold text-xs sm:text-sm transition-all shadow-[0_4px_14px_rgba(76,175,120,0.3)]"
          >
            <span>Pyydä tarjous tästä palvelusta</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};
