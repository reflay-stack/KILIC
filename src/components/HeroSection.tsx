import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Clock, ShieldCheck, CheckCircle2, Zap, FileText, ArrowRight, Award, MapPin, Sparkles, AlertTriangle } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface HeroSectionProps {
  onOpenDevisModal: (serviceType?: string) => void;
  onSelectEmergencyType?: (type: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDevisModal }) => {
  const [selectedEmergency, setSelectedEmergency] = useState<string>('');

  const handleQuickEmergency = (type: string) => {
    setSelectedEmergency(type);
    onOpenDevisModal(type);
  };

  return (
    <section id="accueil" className="relative bg-[#1E293B] text-white pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden border-b border-slate-800">
      {/* Background Animated Accents & Light Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-[#1E293B] to-[#1E293B] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Subtitle, Badges & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            
            {/* Top Local Status Pill with live pulse effect */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-semibold text-slate-200 shadow-sm"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]"></span>
              </span>
              <span className="text-[#F59E0B] font-bold">Artisan Électricien de Proximité</span>
              <span className="text-slate-500">•</span>
              <span>Thonon & Haute-Savoie (74)</span>
            </motion.div>

            {/* H1 Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Électricien à <span className="text-[#F59E0B] inline-block relative">
                Thonon-les-Bains
                <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#F59E0B]/40" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span> & Dans le Chablais - Dépannage 24/7 & Rénovation
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              Intervention rapide 24/7 pour vos urgences électriques et réalisation de vos travaux de rénovation, tableau électrique et borne IRVE en Haute-Savoie.
            </p>

            {/* Main Action Buttons - Sleek Interface Styling */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-6 py-4 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-base shadow-lg shadow-amber-500/25 flex items-center justify-center gap-3 transition-all transform active:scale-95 group"
              >
                <Phone className="w-5 h-5 fill-[#1E293B] group-hover:rotate-12 transition-transform" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-extrabold tracking-wider opacity-90">Dépannage d'Urgence 24/7</div>
                  <div className="text-lg font-black leading-none">Appeler le {COMPANY_INFO.phoneFormatted}</div>
                </div>
              </a>

              <button
                onClick={() => onOpenDevisModal()}
                className="px-6 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#1E293B] font-bold text-base transition-all border border-slate-200 flex items-center justify-center gap-2.5 shadow-md active:scale-95 group"
              >
                <FileText className="w-5 h-5 text-[#F59E0B] group-hover:scale-110 transition-transform" />
                <span>Demander un Devis Gratuit</span>
              </button>
            </div>

            {/* Reassurance Badges Section */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <span>Intervention Rapide (&lt; 30-45 min)</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <span>Devis Transparent & Gratuit</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <span>Garantie Décennale AXA</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <span>Norme NF C 15-100</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Quick Interactive Urgency Box & Visual Showcase Banner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Hero Main Photo Banner with Floating Badges */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl group">
              <div className="h-48 sm:h-56 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80" 
                  alt="Électricien professionnel au travail sur un tableau électrique à Thonon-les-Bains"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                
                {/* Floating Badge Top Left */}
                <motion.div 
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/40 flex items-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span className="text-[11px] font-extrabold text-white">Artisan Certifié Chablais</span>
                </motion.div>

                {/* Floating Badge Top Right */}
                <motion.div 
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute top-3 right-3 bg-emerald-950/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-500/40 flex items-center gap-1.5 shadow-lg"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-[11px] font-extrabold text-emerald-300">Disponible 24h/24</span>
                </motion.div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">KILIC Électricité Thonon</p>
                    <p className="text-sm font-extrabold text-white">Installation & Dépannage Réseau</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-1 bg-amber-500 text-[#1E293B] font-black text-xs rounded-lg shadow-sm">
                      74200
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Choice Interactive Card */}
            <div className="bg-slate-800/90 rounded-3xl p-5 sm:p-6 border border-slate-700 shadow-2xl backdrop-blur-sm relative overflow-hidden">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] shadow-sm">
                    <Zap className="w-4 h-4 fill-[#1E293B]" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white leading-tight">Accès Rapide Intervention</h2>
                    <p className="text-[11px] text-slate-400">Sélectionnez votre type de besoin</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] text-[11px] font-extrabold border border-[#F59E0B]/30">
                  Dépannage 24/7
                </span>
              </div>

              {/* Quick Choice Buttons for Emergency */}
              <div className="space-y-2 mb-4">
                <button
                  onClick={() => handleQuickEmergency('Coupure générale ou partielle')}
                  className="w-full p-3 rounded-xl bg-slate-900/90 hover:bg-slate-900 border border-slate-700 hover:border-[#F59E0B] text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 animate-pulse"></span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-[#F59E0B] transition-colors">
                      ⚡ Coupure générale ou disjoncteur qui saute
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all shrink-0" />
                </button>

                <button
                  onClick={() => handleQuickEmergency('Prise ou Tableau de sécurité')}
                  className="w-full p-3 rounded-xl bg-slate-900/90 hover:bg-slate-900 border border-slate-700 hover:border-[#F59E0B] text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-[#F59E0B] transition-colors">
                      🔌 Odeur de brûlé ou prise défectueuse
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all shrink-0" />
                </button>

                <button
                  onClick={() => handleQuickEmergency('Mise aux normes Tableau Électrique')}
                  className="w-full p-3 rounded-xl bg-slate-900/90 hover:bg-slate-900 border border-slate-700 hover:border-[#F59E0B] text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-[#F59E0B] transition-colors">
                      🛠️ Conformité NF C 15-100 & Tableau
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all shrink-0" />
                </button>

                <button
                  onClick={() => handleQuickEmergency('Borne de Recharge IRVE / Neuf')}
                  className="w-full p-3 rounded-xl bg-slate-900/90 hover:bg-slate-900 border border-slate-700 hover:border-[#F59E0B] text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-[#F59E0B] transition-colors">
                      🚗 Borne IRVE Wallbox ou Rénovation
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              </div>

              {/* Direct call banner inside card with phone highlight */}
              <div className="relative overflow-hidden rounded-xl border border-amber-500/30 p-3 bg-slate-900/90 flex items-center justify-between gap-3">
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium">
                    Technicien de garde sur le secteur :
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 text-base sm:text-lg font-black text-[#F59E0B] hover:underline tracking-wider"
                  >
                    <Phone className="w-4 h-4 animate-bounce fill-[#F59E0B]" />
                    <span>06 27 69 01 70</span>
                  </a>
                </div>
                <div className="text-right shrink-0">
                  <span className="px-2 py-1 rounded bg-[#F59E0B]/20 text-[#F59E0B] text-[10px] font-extrabold border border-[#F59E0B]/30">
                    Secteur 74200
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
