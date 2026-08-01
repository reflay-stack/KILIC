import React from 'react';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, Phone, Sparkles, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import emblemImage from '../assets/images/regenerated_image_1785581201896.jpg';

interface EmblemSectionProps {
  onOpenDevisModal: () => void;
}

export const EmblemSection: React.FC<EmblemSectionProps> = ({ onOpenDevisModal }) => {
  return (
    <section className="py-16 bg-gradient-to-b from-[#1E293B] to-slate-900 text-white relative overflow-hidden border-t border-b border-amber-500/20">
      {/* Background Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Mascot Artwork Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/40 shadow-2xl bg-slate-900 group">
              
              {/* Mascot Image Display */}
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                {/* Embedded High-Res Mascot Render Representation */}
                <img 
                  src={emblemImage} 
                  alt="Emblème Officiel KILIC Électricité - Le petit robot électricien ampoule branché sur prise" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />

                {/* Overlay Glow & Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                
                {/* SVG Overlay Mascot Badge Artwork Accent */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-6">
                  <div className="relative w-full h-full max-w-md flex flex-col justify-end">
                    
                    {/* Glowing Mascot Badge */}
                    <div className="p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-amber-500/50 shadow-xl flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#F59E0B] text-[#1E293B] flex items-center justify-center font-black shrink-0 shadow-lg shadow-amber-500/30 animate-pulse">
                        <Zap className="w-6 h-6 fill-[#1E293B]" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#F59E0B]">
                          Emblème Officiel
                        </span>
                        <h3 className="text-base font-extrabold text-white leading-tight">
                          Le Mascot "Ampoule Branchée"
                        </h3>
                        <p className="text-xs text-slate-300">
                          Symbole d'énergie, de réactivité et de sécurité 24/7
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Floating Top Tag */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-500 text-[#1E293B] font-black text-xs uppercase tracking-wider shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 fill-[#1E293B]" />
                  <span>KILIC Électricité 74</span>
                </div>
              </div>

              {/* Bottom Quote Bar */}
              <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300 font-medium">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>"Branché directement sur vos urgences"</span>
                </span>
                <span className="text-amber-400 font-extrabold">Thonon & Chablais</span>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Explanatory Text & Values */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 fill-amber-400" />
              <span>Identité & Savoir-Faire</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              Notre Emblème : L'Esprit de Service & la Sécurité Avant Tout
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed font-normal">
              Représenté par notre mascotte au coeur chaud et à la tête lumineuse se branchant avec précision, l'emblème de <strong className="text-white">KILIC Électricité</strong> incarne notre engagement quotidien auprès des habitants de <strong className="text-[#F59E0B]">Thonon-les-Bains et du Chablais</strong>.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lumière & Réactivité</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Comme notre ampoule toujours allumée, M. KILIC intervient 24/7 pour diagnostiquer et résoudre vos pannes rapidement.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Branchements aux Normes NF C 15-100</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Chaque raccordement est exécuté avec la rigueur des composants certifiés (Schneider, Legrand) et couvert par la garantie décennale AXA.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Confiance & Transparence</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Devis gratuit et clair avant toute intervention. Aucune mauvaise surprise sur vos factures de dépannage ou de rénovation.
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenDevisModal}
                className="px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <Zap className="w-4 h-4 fill-[#1E293B]" />
                <span>Demander un devis gratuit</span>
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#F59E0B]" />
                <span>Appeler le {COMPANY_INFO.phoneFormatted}</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
