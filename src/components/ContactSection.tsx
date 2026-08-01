import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, AlertCircle, FileText, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { QuoteFormData } from '../types';

interface ContactSectionProps {
  initialServiceType?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialServiceType }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Thonon-les-Bains',
    serviceType: initialServiceType || 'Urgence / Dépannage 24/7',
    urgencyLevel: '24_7',
    description: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [ticketId, setTicketId] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    const generatedId = `KILIC-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
    setSubmitted(true);
  };

  return (
    <section id="contact-devis" className="py-16 lg:py-24 bg-[#F8FAFC] text-[#1E293B] relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200 border border-slate-300 text-[#1E293B] text-xs font-extrabold uppercase tracking-wider">
            <Send className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Réponse Rapide & Devis Gratuit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            Contactez KILIC Électricité à Thonon-les-Bains
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Pour toute demande de dépannage d'urgence 24/7 ou pour obtenir un devis gratuit pour vos travaux d'électricité, remplissez le formulaire ci-dessous ou appelez-nous directement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Business Contact Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6"
          >
            
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] shrink-0 shadow-sm">
                <Zap className="w-6 h-6 fill-[#1E293B]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1E293B]">{COMPANY_INFO.name}</h3>
                <p className="text-xs text-slate-500 font-medium">Électricien Généraliste & Dépannage Rapide</p>
              </div>
            </div>

            {/* Direct Phone Banner */}
            <div className="p-5 rounded-2xl bg-[#1E293B] text-white border border-slate-800 text-center space-y-2 shadow-lg">
              <span className="text-xs text-[#F59E0B] font-extrabold uppercase tracking-wider block">
                ⚡ Ligne Directe Technicien & Urgences 24/7
              </span>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 text-2xl font-black text-[#F59E0B] hover:underline transition-colors tracking-wide"
              >
                <Phone className="w-6 h-6 animate-bounce fill-[#F59E0B]" />
                <span>{COMPANY_INFO.phoneFormatted}</span>
              </a>
              <p className="text-[11px] text-slate-300">
                Appel direct ou SMS pour une prise en charge immédiate
              </p>
            </div>

            {/* Address & Hours List */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700 font-medium">
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-[#1E293B]">
                  <MapPin className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="font-bold text-[#1E293B]">Adresse du siège :</div>
                  <div className="text-slate-600">{COMPANY_INFO.fullAddress}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-[#1E293B]">
                  <Clock className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="font-bold text-[#1E293B]">Horaires d'ouverture :</div>
                  <div className="text-slate-600">{COMPANY_INFO.hoursStandard}</div>
                  <div className="text-[#1E293B] font-extrabold text-xs mt-0.5">{COMPANY_INFO.hoursEmergency}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-[#1E293B]">
                  <Mail className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="font-bold text-[#1E293B]">Adresse e-mail :</div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-600 hover:text-[#F59E0B] transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

            </div>

            {/* Reassurance Footer */}
            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Assurance Décennale AXA France - N° SIRET {COMPANY_INFO.siret}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Interventions certifiées conformes aux normes NF C 15-100</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Quote Request Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl"
          >
            
            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#1E293B]">Demande Envoyée avec Succès !</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Merci <strong className="text-[#1E293B]">{formData.fullName}</strong>. Votre demande de devis/dépannage a bien été enregistrée sous le numéro de suivi <strong className="text-[#1E293B] font-extrabold">{ticketId}</strong>.
                </p>
                
                <div className="p-4 rounded-xl bg-white text-left text-xs text-slate-700 space-y-2 border border-slate-200 font-medium">
                  <div><strong>Téléphone :</strong> {formData.phone}</div>
                  <div><strong>Service demandé :</strong> {formData.serviceType}</div>
                  <div><strong>Commune :</strong> {formData.city}</div>
                  {formData.description && <div><strong>Détails :</strong> {formData.description}</div>}
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#1E293B] font-bold">
                  ⚡ Pour une urgence absolue en cours, veuillez appeler directement le 06 27 69 01 70.
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      phone: '',
                      email: '',
                      city: 'Thonon-les-Bains',
                      serviceType: 'Urgence / Dépannage 24/7',
                      urgencyLevel: '24_7',
                      description: '',
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1E293B] text-xs font-bold border border-slate-200"
                >
                  Envoyer une nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-[#1E293B] flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#F59E0B]" />
                    Formulaire de Devis & Contact
                  </h3>
                  <span className="text-xs text-[#1E293B] font-bold">* Champs obligatoires</span>
                </div>

                {/* Nom & Prénom */}
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                    Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ex: Jean Dupont"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] transition-colors"
                  />
                </div>

                {/* Phone & Email Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                      Téléphone (Obligatoire) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="06 XX XX XX XX"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                      Adresse E-mail (Optionnel)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jean.dupont@email.fr"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] transition-colors"
                    />
                  </div>
                </div>

                {/* Service Type Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                    Type de besoin / Service *
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] focus:outline-none focus:border-[#F59E0B] transition-colors font-medium"
                  >
                    <option value="Urgence / Dépannage 24/7">⚡ Urgence / Dépannage 24/7 (Coupure, panne)</option>
                    <option value="Tableau électrique & NF C 15-100">🛠️ Tableau électrique & Mise aux normes NF C 15-100</option>
                    <option value="Rénovation Complète">🏠 Rénovation électrique complète (Maison/Appartement)</option>
                    <option value="Bornes de Recharge IRVE">🚗 Borne de recharge véhicule électrique (IRVE)</option>
                    <option value="Éclairage & Prises Neuf">💡 Éclairage, prises & réseau VDI</option>
                    <option value="Chauffage Électrique">🔥 Chauffage électrique & radiateurs</option>
                    <option value="Autre demande">💬 Autre besoin particulier</option>
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                    Commune du chantier
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Ex: Thonon-les-Bains, Évian, Publier..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] transition-colors"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                    Message / Détails du projet
                  </label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Décrivez brièvement le problème ou votre projet (ex: disjoncteur qui saute quand on allume le four, remplacement tableau ancien...)"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-base transition-all shadow-md flex items-center justify-center gap-2 transform active:scale-95"
                >
                  <Send className="w-5 h-5 fill-[#1E293B]" />
                  <span>Envoyer Ma Demande de Devis</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center font-medium">
                  🔒 Vos données restent strictement confidentielles. Devis gratuit sans aucun engagement.
                </p>

              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
};
