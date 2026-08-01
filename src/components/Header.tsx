import React, { useState, useEffect } from 'react';
import { Phone, Zap, Clock, Shield, MapPin, Menu, X, ArrowRight, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface HeaderProps {
  onOpenDevisModal: (serviceType?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDevisModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Bar for Urgent Contacts & Business Info */}
      <div className="bg-[#0F172A] text-slate-300 text-xs py-2 px-4 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-medium text-[11px] border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Disponible 24/7 pour urgences
            </span>
            <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Thonon-les-Bains (74200) & Chablais</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Lun-Ven: 08h-17h30 | Urgences 24/7</span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-[#F59E0B] font-semibold hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 animate-bounce" />
              <span>Urgence 24/7 : {COMPANY_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header with Sleek Interface border-b-4 */}
      <nav
        className={`w-full transition-all duration-200 bg-[#1E293B] text-white border-b-4 border-[#F59E0B] shadow-md ${
          isScrolled ? 'py-3' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand matching Sleek Interface specification */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group"
          >
            <div className="bg-[#F59E0B] p-2 rounded-xl group-hover:scale-105 transition-transform flex items-center justify-center shadow-md shadow-amber-500/20">
              <Zap className="w-6 h-6 text-[#1E293B] fill-[#1E293B]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-extrabold tracking-tight text-white uppercase font-sans">
                  KILIC
                </span>
                <span className="text-2xl font-extrabold tracking-tight text-[#F59E0B] font-sans">
                  ÉLECTRICITÉ
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                Électricien Thonon & Chablais
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-200">
            <button
              onClick={() => scrollToSection('accueil')}
              className="hover:text-[#F59E0B] transition-colors py-1"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-[#F59E0B] transition-colors py-1"
            >
              Nos Services
            </button>
            <button
              onClick={() => scrollToSection('zone-intervention')}
              className="hover:text-[#F59E0B] transition-colors py-1"
            >
              Zone d'intervention
            </button>
            <button
              onClick={() => scrollToSection('avis-realisations')}
              className="hover:text-[#F59E0B] transition-colors py-1"
            >
              Avis & Réalisations
            </button>
            <button
              onClick={() => scrollToSection('contact-devis')}
              className="hover:text-[#F59E0B] transition-colors py-1"
            >
              Contact
            </button>
          </div>

          {/* Right Action Buttons with Sleek Interface pill design */}
          <div className="hidden sm:flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Urgence 24h/24 & 7j/7</p>
              <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-lg font-extrabold text-[#F59E0B] hover:underline">
                {COMPANY_INFO.phoneFormatted}
              </a>
            </div>
            <button
              onClick={() => onOpenDevisModal()}
              className="bg-white text-[#1E293B] hover:bg-slate-100 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-lg transition-all border border-slate-200 active:scale-95"
            >
              Demander un devis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="p-2 rounded-xl bg-[#F59E0B] text-[#1E293B] font-bold text-xs flex items-center gap-1 shadow"
            >
              <Phone className="w-4 h-4 fill-[#1E293B]" />
              <span className="sr-only sm:not-sr-only">Appeler</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 focus:outline-none"
              aria-label="Menu Mobile"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1E293B] border-b border-slate-700 px-4 pt-3 pb-6 space-y-3 mt-3 animate-fadeIn">
            <button
              onClick={() => scrollToSection('accueil')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-[#F59E0B]"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-[#F59E0B]"
            >
              Nos Services
            </button>
            <button
              onClick={() => scrollToSection('zone-intervention')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-[#F59E0B]"
            >
              Zone d'intervention
            </button>
            <button
              onClick={() => scrollToSection('avis-realisations')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-[#F59E0B]"
            >
              Avis Clients & Réalisations
            </button>
            <button
              onClick={() => scrollToSection('contact-devis')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-[#F59E0B]"
            >
              Contact & Devis
            </button>

            <div className="pt-3 border-t border-slate-700 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDevisModal();
                }}
                className="w-full py-3 rounded-xl bg-white text-[#1E293B] font-bold text-sm flex items-center justify-center gap-2 shadow"
              >
                <FileText className="w-4 h-4 text-[#F59E0B]" />
                Demander un Devis Gratuit
              </button>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-3 rounded-xl bg-[#F59E0B] text-[#1E293B] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Phone className="w-4 h-4" />
                Dépannage d'Urgence : {COMPANY_INFO.phoneFormatted}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
