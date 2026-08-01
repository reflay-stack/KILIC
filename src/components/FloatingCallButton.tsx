import React from 'react';
import { motion } from 'motion/react';
import { Phone, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const FloatingCallButton: React.FC = () => {
  return (
    <motion.a
      href={`tel:${COMPANY_INFO.phoneRaw}`}
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 }}
      whileTap={{ scale: 0.92 }}
      className="fixed right-4 bottom-20 z-50 md:hidden flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#F59E0B] text-[#1E293B] font-extrabold text-xs shadow-2xl border-2 border-white/90 active:scale-95 transition-transform"
      aria-label="Appeler maintenant"
    >
      {/* Animated phone icon with pulse effect */}
      <div className="relative flex items-center justify-center shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1E293B] opacity-30"></span>
        <div className="w-8 h-8 rounded-full bg-[#1E293B] text-[#F59E0B] flex items-center justify-center shadow-inner">
          <Phone className="w-4 h-4 fill-[#F59E0B]" />
        </div>
      </div>

      <div className="flex flex-col text-left pr-1 leading-tight">
        <span className="text-[9px] uppercase tracking-wider font-black text-[#1E293B]/80 flex items-center gap-0.5">
          <Zap className="w-2.5 h-2.5 fill-[#1E293B]" /> 24/7
        </span>
        <span className="text-xs font-black text-[#1E293B] whitespace-nowrap">
          Appeler maintenant
        </span>
      </div>
    </motion.a>
  );
};
