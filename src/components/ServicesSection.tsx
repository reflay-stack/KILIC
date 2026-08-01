import React from 'react';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, Home, Car, Check, ArrowRight, Sparkles } from 'lucide-react';
import { SERVICES_LIST, COMPANY_INFO } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenDevisModal: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onOpenDevisModal }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#1E293B] group-hover:text-[#1E293B]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#1E293B] group-hover:text-[#1E293B]" />;
      case 'Home':
        return <Home className="w-6 h-6 text-[#1E293B] group-hover:text-[#1E293B]" />;
      case 'Car':
        return <Car className="w-6 h-6 text-[#1E293B] group-hover:text-[#1E293B]" />;
      default:
        return <Zap className="w-6 h-6 text-[#1E293B] group-hover:text-[#1E293B]" />;
    }
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8FAFC] text-[#1E293B] relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200 border border-slate-300 text-[#1E293B] text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Savoir-Faire & Expertise Qualifiée</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            Nos Prestations Électriques à Thonon-les-Bains & Dans le Chablais
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            De l'intervention d'urgence 24h/24 à la rénovation complète aux normes NF C 15-100, KILIC Électricité garantit un travail soigné, sécurisé et certifié.
          </p>
        </motion.div>

        {/* 4 Core Service Cards Grid - Sleek Interface Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className={`bg-white p-6 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between group hover:border-[#F59E0B] transition-all duration-300 relative ${
                service.isEmergency ? 'ring-2 ring-[#F59E0B]/50' : ''
              }`}
            >
              <div>
                {/* Image Header with Tag */}
                {service.imageUrl && (
                  <div className="relative h-44 -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-3xl border-b border-slate-100 group-hover:opacity-95 transition-opacity">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none"></div>
                    
                    {/* Floating Icon & Tag */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md border border-white/50 flex items-center justify-center shrink-0 shadow-md">
                        {getServiceIcon(service.iconName)}
                      </div>
                      <span
                        className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm ${
                          service.isEmergency
                            ? 'bg-[#F59E0B] text-[#1E293B] font-black'
                            : 'bg-white/90 backdrop-blur-md text-slate-800 border border-white/50'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>
                  </div>
                )}

                {/* Emergency Tag Badge Fallback if no image */}
                {!service.imageUrl && (
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center shrink-0 group-hover:bg-[#F59E0B] transition-colors shadow-sm">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span
                      className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                        service.isEmergency
                          ? 'bg-[#F59E0B] text-[#1E293B] font-black'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>
                )}

                {/* Title & Description */}
                <div className="space-y-3 mb-6">
                  <h3 className="text-xl font-bold text-[#1E293B] group-hover:text-[#F59E0B] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Core Features List */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => onSelectService(service)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1E293B] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border border-slate-200"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenDevisModal(service.title)}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs transition-colors flex items-center justify-center gap-1 shadow-md"
                >
                  <span>Devis Gratuit Pour Ce Service</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* NF C 15-100 & Standards Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 p-6 rounded-3xl bg-[#1E293B] text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-[#1E293B]" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">Mise en Sécurité & Diagnostic Consuel</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Toutes nos installations respectent scrupuleusement la norme NF C 15-100 et sont couvertes par notre garantie décennale AXA Assurance.
              </p>
            </div>
          </div>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="px-5 py-3 rounded-full bg-white text-[#1E293B] hover:bg-slate-100 font-extrabold text-xs sm:text-sm shrink-0 transition-all flex items-center gap-2 shadow"
          >
            <span>Une question technique ? Appelez le {COMPANY_INFO.phoneFormatted}</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
