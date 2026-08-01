import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Send, CheckCircle2, Phone, Zap, FileText, Calculator, AlertCircle, Mail, Check, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface DevisModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const DevisModal: React.FC<DevisModalProps> = ({ isOpen, onClose, preselectedService }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Thonon-les-Bains');
  const [serviceType, setServiceType] = useState('Urgence / Dépannage 24/7');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Validation touched state
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  // Validation functions
  const isNameValid = fullName.trim().length >= 2;

  const validatePhone = (val: string) => {
    const digits = val.replace(/[\s.-]/g, '');
    return /^(?:(?:\+33|0033|0)[1-9])\d{8}$/.test(digits);
  };
  const isPhoneValid = validatePhone(phone);

  const validateEmail = (val: string) => {
    if (!val.trim()) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };
  const isEmailValid = validateEmail(email);

  const isFormValid = isNameValid && isPhoneValid && isEmailValid;

  // Handle phone auto-formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow typing numbers, +, spaces, dots, hyphens
    const cleanedDigits = raw.replace(/[^\d+]/g, '');
    
    if (cleanedDigits.startsWith('+33')) {
      const rest = cleanedDigits.slice(3).replace(/\D/g, '').slice(0, 9);
      const parts = rest.match(/(\d{1})(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2})/);
      let formatted = '+33';
      if (parts) {
        if (parts[1]) formatted += ' ' + parts[1];
        if (parts[2]) formatted += ' ' + parts[2];
        if (parts[3]) formatted += ' ' + parts[3];
        if (parts[4]) formatted += ' ' + parts[4];
        if (parts[5]) formatted += ' ' + parts[5];
      }
      setPhone(formatted);
    } else {
      const digits = raw.replace(/\D/g, '').slice(0, 10);
      const groups = digits.match(/.{1,2}/g);
      setPhone(groups ? groups.join(' ') : digits);
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ fullName: true, phone: true, email: true });

    if (!isFormValid) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setSubmitAttempted(false);
    setTouched({});
    setFullName('');
    setEmail('');
    setPhone('');
    setDetails('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#1E293B] space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] shadow-sm">
              <Calculator className="w-5 h-5 fill-[#1E293B]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#1E293B]">Demande de Devis Express</h3>
              <p className="text-xs text-slate-500 font-medium">Gratuit, rapide et sans engagement dans le Chablais</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-[#1E293B] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="py-6 text-center space-y-5"
          >
            {/* Animated Checkmark Badge with Spring Physics & Pulse Ring */}
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              {/* Outer Pulse Ring 1 */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.35, 1.25], opacity: [0, 0.4, 0.2] }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-emerald-400/30"
              />
              
              {/* Outer Pulse Ring 2 */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.6, 1.5], opacity: [0, 0.25, 0] }}
                transition={{ duration: 1.5, delay: 0.1, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-emerald-500/20"
              />

              {/* Main Badge Container */}
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 relative z-10"
              >
                <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path 
                    d="M20 6L9 17l-5-5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.25, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* Title & Info with Stagger */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Demande Reçue avec Succès</span>
              </div>
              <h4 className="text-2xl font-black text-[#1E293B]">Formulaire Transmis !</h4>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-sm mx-auto">
                Merci M./Mme <strong className="text-[#1E293B] font-bold">{fullName}</strong>. Votre dossier a été transmis à M. KILIC. Vous recevrez une réponse rapide au <strong className="text-[#1E293B] font-extrabold">{phone}</strong> ou sur <strong className="text-[#1E293B]">{email}</strong>.
              </p>
            </motion.div>

            {/* Emergency Reassurance Box */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-[#1E293B] font-bold shadow-sm"
            >
              ⚡ Une urgence électrique immédiate ? Appelez directement le <span className="text-amber-700 font-black">{COMPANY_INFO.phoneFormatted}</span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md active:scale-98"
            >
              Fermer la fenêtre
            </motion.button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Nom & Prénom */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-[#1E293B]">
                  Nom & Prénom *
                </label>
                {(touched.fullName || submitAttempted) && (
                  <span className={`text-[10px] font-semibold ${isNameValid ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {isNameValid ? 'Valide' : 'Nom requis (min 2 car.)'}
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  placeholder="Ex: Martin Rossi"
                  className={`w-full px-4 py-3 pr-10 bg-slate-50 border rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none transition-colors ${
                    (touched.fullName || submitAttempted)
                      ? isNameValid
                        ? 'border-emerald-500 bg-emerald-50/20 focus:border-emerald-600'
                        : 'border-rose-400 bg-rose-50/20 focus:border-rose-500'
                      : 'border-slate-200 focus:border-[#F59E0B]'
                  }`}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  {(touched.fullName || submitAttempted) && (
                    isNameValid ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-500" />
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Téléphone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Téléphone */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-[#1E293B]">
                    Téléphone *
                  </label>
                  {(touched.phone || submitAttempted) && (
                    <span className={`text-[10px] font-semibold ${isPhoneValid ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {isPhoneValid ? 'Format valide' : '10 chiffres (06...)'}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    onBlur={() => handleBlur('phone')}
                    placeholder="06 27 69 01 70"
                    className={`w-full px-4 py-3 pr-10 bg-slate-50 border rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none transition-colors ${
                      (touched.phone || submitAttempted)
                        ? isPhoneValid
                          ? 'border-emerald-500 bg-emerald-50/20 focus:border-emerald-600'
                          : 'border-rose-400 bg-rose-50/20 focus:border-rose-500'
                        : 'border-slate-200 focus:border-[#F59E0B]'
                    }`}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    {(touched.phone || submitAttempted) && (
                      isPhoneValid ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      )
                    )}
                  </div>
                </div>
                {phone.length > 0 && !isPhoneValid && (touched.phone || submitAttempted) && (
                  <p className="text-[10px] text-rose-500 mt-1 font-medium">
                    Exemple: 06 12 34 56 78
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-[#1E293B]">
                    Email *
                  </label>
                  {(touched.email || submitAttempted) && (
                    <span className={`text-[10px] font-semibold ${isEmailValid ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {isEmailValid ? 'Format valide' : 'Email invalide'}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="nom@exemple.fr"
                    className={`w-full px-4 py-3 pr-10 bg-slate-50 border rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none transition-colors ${
                      (touched.email || submitAttempted)
                        ? isEmailValid
                          ? 'border-emerald-500 bg-emerald-50/20 focus:border-emerald-600'
                          : 'border-rose-400 bg-rose-50/20 focus:border-rose-500'
                        : 'border-slate-200 focus:border-[#F59E0B]'
                    }`}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    {(touched.email || submitAttempted) && (
                      isEmailValid ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      )
                    )}
                  </div>
                </div>
                {email.length > 0 && !isEmailValid && (touched.email || submitAttempted) && (
                  <p className="text-[10px] text-rose-500 mt-1 font-medium">
                    Exemple: contact@domaine.fr
                  </p>
                )}
              </div>

            </div>

            {/* Commune du chantier */}
            <div>
              <label className="block text-xs font-bold text-[#1E293B] mb-1">
                Commune du chantier
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Thonon, Évian, Publier..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            {/* Service souhaité */}
            <div>
              <label className="block text-xs font-bold text-[#1E293B] mb-1">
                Service souhaité
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#1E293B] focus:outline-none focus:border-[#F59E0B] font-medium"
              >
                <option value="Urgence / Dépannage 24/7">⚡ Dépannage & Urgence 24/7</option>
                <option value="Rénovation & Mise aux normes">🛠️ Rénovation & Mise aux normes NF C 15-100</option>
                <option value="Installation Électrique Neuf">🏠 Installation Électrique Neuf</option>
                <option value="Chauffage & Bornes de recharge">🚗 Chauffage & Bornes de recharge IRVE</option>
              </select>
            </div>

            {/* Précisions / Description */}
            <div>
              <label className="block text-xs font-bold text-[#1E293B] mb-1">
                Précisions / Description (Optionnel)
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ex: Remplacement tableau ancien, ajout de prises..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] resize-none"
              ></textarea>
            </div>

            {/* Submit Error Message if attempt failed */}
            {submitAttempted && !isFormValid && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-600 font-semibold animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Veuillez corriger les champs en rouge avant d'envoyer votre demande.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
            >
              <Send className="w-4 h-4 fill-[#1E293B]" />
              <span>Recevoir Mon Devis Gratuit</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

