import React from 'react';
import { Phone, FileText, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface FloatingMobileBarProps {
  onOpenDevisModal: () => void;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ onOpenDevisModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-2xl">
      <div className="grid grid-cols-12 gap-2.5 items-center">
        
        {/* Quick Devis Button */}
        <button
          onClick={onOpenDevisModal}
          className="col-span-4 py-3 px-2 rounded-2xl bg-slate-100 text-[#1E293B] font-extrabold text-xs flex flex-col items-center justify-center gap-1 border border-slate-200 active:bg-slate-200"
        >
          <FileText className="w-4 h-4 text-[#F59E0B]" />
          <span>Devis Gratuit</span>
        </button>

        {/* Emergency Call Floating Button */}
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="col-span-8 py-3 px-3 rounded-2xl bg-[#F59E0B] text-[#1E293B] font-extrabold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform"
        >
          <div className="relative flex items-center justify-center">
            <Phone className="w-4 h-4 text-[#1E293B] fill-[#1E293B]" />
          </div>
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider font-extrabold text-[#1E293B]/80">Appel Urgence 24/7</div>
            <div className="text-sm font-black text-[#1E293B]">{COMPANY_INFO.phoneFormatted}</div>
          </div>
        </a>

      </div>
    </div>
  );
};
