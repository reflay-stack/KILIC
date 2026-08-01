import React from 'react';
import { X, Check, Phone, ShieldCheck, Zap, ArrowRight, FileText } from 'lucide-react';
import { ServiceItem } from '../types';
import { COMPANY_INFO } from '../data/content';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenDevis: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose, onOpenDevis }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#1E293B] space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] shadow-sm">
              <Zap className="w-5 h-5 fill-[#1E293B]" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-[#F59E0B] uppercase tracking-wider">{service.tag}</span>
              <h3 className="text-xl font-extrabold text-[#1E293B]">{service.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-[#1E293B] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Description */}
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
            {service.fullDesc}
          </p>

          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider pt-2">
            Prestations incluses dans cette catégorie :
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium bg-slate-50 p-3 rounded-xl border border-slate-200">
                <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reassurance Banner */}
        <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-between text-xs text-slate-700 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Garantie Décennale AXA & Conformité NF C 15-100</span>
          </div>
          <span className="text-[#1E293B] font-extrabold">{service.startingPrice}</span>
        </div>

        {/* Modal CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onOpenDevis(service.title);
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 fill-[#1E293B]" />
            <span>Demander un Devis Pour Ce Service</span>
          </button>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="py-3.5 px-4 rounded-2xl bg-[#1E293B] hover:bg-slate-800 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow"
          >
            <Phone className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
            <span>Appeler {COMPANY_INFO.phoneFormatted}</span>
          </a>
        </div>

      </div>
    </div>
  );
};
