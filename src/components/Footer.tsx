import React from 'react';
import { Zap, Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { COMPANY_INFO, SEO_KEYWORDS, INTERVENTION_CITIES, getStructuredDataSchema } from '../data/content';

interface FooterProps {
  onOpenDevisModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDevisModal }) => {
  const schemaData = getStructuredDataSchema();

  return (
    <footer className="bg-[#1E293B] text-slate-300 text-xs border-t border-slate-800 pt-16 pb-28 md:pb-16">
      {/* Schema.org JSON-LD Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Presentation */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] font-black shadow-sm">
                <Zap className="w-5 h-5 fill-[#1E293B]" />
              </div>
              <span className="text-xl font-black text-white tracking-wide">
                KILIC <span className="text-[#F59E0B] font-light">ÉLECTRICITÉ</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Entreprise d'électricité générale & dépannage d'urgence 24h/24 et 7j/7 basée à Thonon-les-Bains. Intervention rapide dans tout le Chablais et le Grand Genève.
            </p>
            <div className="pt-2 text-slate-300 font-bold text-[11px] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
              <span>Garantie Décennale AXA • Norme NF C 15-100</span>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Nos Prestations
            </h3>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Dépannage & Urgence 24/7 Thonon</a></li>
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Mise en conformité NF C 15-100</a></li>
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Remplacement Tableau Électrique</a></li>
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Rénovation Électrique Villa & Appartement</a></li>
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Installation Bornes de Recharge IRVE</a></li>
              <li><a href="#services" className="hover:text-[#F59E0B] transition-colors">Éclairage LED & Réseaux VDI</a></li>
            </ul>
          </div>

          {/* Col 3: Zone Intervention Cities */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Secteurs d'Intervention (74)
            </h3>
            <ul className="space-y-2 text-slate-400 grid grid-cols-2 gap-x-2 font-medium">
              {INTERVENTION_CITIES.slice(0, 8).map((city) => (
                <li key={city.name}>
                  <a href="#zone-intervention" className="hover:text-[#F59E0B] transition-colors">
                    • {city.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact & Hours */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Contact & Urgences
            </h3>
            <div className="space-y-2.5 text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>19 Route de Vongy, Bât 16, 74200 Thonon</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-extrabold text-[#F59E0B] hover:underline">
                  {COMPANY_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Urgences 24/7 | Lun-Ven 8h-17h30</span>
              </div>
              <button
                onClick={onOpenDevisModal}
                className="w-full mt-3 py-2.5 px-4 rounded-full bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs shadow-md transition-all"
              >
                Demander un Devis Gratuit
              </button>
            </div>
          </div>

        </div>

        {/* SEO Tags Cloud Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
            <span className="font-extrabold text-white uppercase mr-1">Mots-clés SEO Local :</span>
            {SEO_KEYWORDS.map((kw, i) => (
              <span key={i} className="bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60 font-medium text-slate-300">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-medium">
          <p>© {new Date().getFullYear()} KILIC Électricité — Tous droits réservés. SIRET : {COMPANY_INFO.siret}.</p>
          <div className="flex items-center gap-4">
            <span>Mentions Légales</span>
            <span>•</span>
            <span>Politique de Confidentialité</span>
            <span>•</span>
            <span>Normes NF C 15-100</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
