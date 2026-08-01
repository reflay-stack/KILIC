import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Phone, Search, CheckCircle2, Building2, Car } from 'lucide-react';
import { INTERVENTION_CITIES, COMPANY_INFO } from '../data/content';

export const InterventionZoneSection: React.FC = () => {
  const [selectedCityName, setSelectedCityName] = useState<string>('Thonon-les-Bains');
  const [customSearch, setCustomSearch] = useState<string>('');

  const selectedCity = INTERVENTION_CITIES.find(c => c.name.toLowerCase() === selectedCityName.toLowerCase()) || INTERVENTION_CITIES[0];

  const filteredCities = INTERVENTION_CITIES.filter(c => 
    c.name.toLowerCase().includes(customSearch.toLowerCase()) || 
    c.postalCode.includes(customSearch)
  );

  return (
    <section id="zone-intervention" className="py-16 lg:py-24 bg-[#F8FAFC] text-[#1E293B] relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200 border border-slate-300 text-[#1E293B] text-xs font-extrabold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Chablais & Haute-Savoie (74)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            Votre Électricien de Proximité dans le Chablais
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Basé au <strong className="text-[#1E293B] font-extrabold">19 Route de Vongy, Bâtiment 16 à Thonon-les-Bains (74200)</strong>, KILIC Électricité intervient en urgence et sur rendez-vous dans toute la communauté de communes du Bas-Chablais, du Haut-Chablais et du Grand Genève.
          </p>
        </motion.div>

        {/* Main Grid: Interactive Map + Cities & ETA Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Map Frame & Address Details */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xl space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-[#1E293B] shadow-sm">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#1E293B]">Siège & Atelier KILIC Électricité</h3>
                  <p className="text-xs text-slate-500 font-medium">{COMPANY_INFO.fullAddress}</p>
                </div>
              </div>

              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#1E293B] hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0 shadow"
              >
                <Navigation className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Ouvrir sur GPS</span>
              </a>
            </div>

            {/* Google Maps / OpenStreetMap Iframe Centered on Route de Vongy Thonon */}
            <div className="relative w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
              <iframe
                title="Carte d'intervention KILIC Électricité Thonon Route de Vongy"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2753.181343716035!2d6.4912234!3d46.3621415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c3c72b2605e2d%3A0x6b107b3226a4220b!2s19%20Rte%20de%20Vongy%2C%2074200%20Thonon-les-Bains!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              ></iframe>

              {/* Overlay Marker Badge on Map */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-slate-200 p-3.5 rounded-2xl shadow-lg max-w-xs">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#1E293B] mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse"></span>
                  <span>Point de Départ Techniciens</span>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  19 Route de Vongy, Bât 16 — Thonon-les-Bains. Véhicules d'intervention équipés 24h/24.
                </p>
              </div>
            </div>

            {/* Address Banner */}
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Urgence 24h/24 & 7j/7 — Rayon d'action de 35 km</span>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="text-[#1E293B] font-extrabold hover:underline flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>06 27 69 01 70</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Cities List & Estimated Arrival Time Calculator */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* ETA Calculator Widget */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-[#1E293B]">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1E293B]">Estimation Temps d'Arrivée Urgence</h3>
                  <p className="text-xs text-slate-500">Calcul du délai moyen depuis Thonon</p>
                </div>
              </div>

              {/* City Selection Buttons */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">
                  Sélectionnez votre commune dans le Chablais :
                </label>
                
                {/* Search Bar */}
                <div className="relative mb-3">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={customSearch}
                    onChange={(e) => setCustomSearch(e.target.value)}
                    placeholder="Rechercher une ville (ex: Évian, Sciez, Douvaine)..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#1E293B] placeholder-slate-400 focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {filteredCities.map((city) => (
                    <button
                      key={city.name}
                      onClick={() => setSelectedCityName(city.name)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        selectedCityName === city.name
                          ? 'bg-[#F59E0B] text-[#1E293B] shadow-md'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      <span>{city.name}</span>
                      <span className="text-[10px] opacity-75">({city.postalCode})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculation Result */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
                  <span>Destination : <strong className="text-[#1E293B] font-bold">{selectedCity.name} ({selectedCity.postalCode})</strong></span>
                  <span>Distance : <strong className="text-[#1E293B] font-bold">~{selectedCity.distanceKm} km</strong></span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="text-xs text-slate-700 font-semibold">Temps moyen d'arrivée dépannage :</span>
                  <span className="text-lg font-black text-[#1E293B] flex items-center gap-1">
                    <Clock className="w-4 h-4 text-[#F59E0B]" />
                    ~{selectedCity.estTimeMin} min
                  </span>
                </div>
              </div>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-3.5 rounded-2xl bg-[#F59E0B] hover:bg-amber-400 text-[#1E293B] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <Phone className="w-4 h-4 fill-[#1E293B]" />
                <span>Déclencher une intervention à {selectedCity.name}</span>
              </a>
            </div>

            {/* List of Prompt Required Cities & Regional Landscape Banner */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <div className="relative h-32 rounded-2xl overflow-hidden border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80"
                  alt="Paysage du Chablais et Lac Léman depuis Thonon-les-Bains"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-[#F59E0B]">Secteur Thonon & Lac Léman</p>
                    <p className="text-[11px] text-slate-200 font-medium">Interventions 7j/7 dans toute la Haute-Savoie</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold border border-white/30">
                    74200
                  </span>
                </div>
              </div>

              <h3 className="text-xs font-black uppercase tracking-wider text-[#1E293B] pt-1">
                Communes Principales Desservies en Haute-Savoie
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Thonon-les-Bains</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Évian-les-Bains</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Publier & Amphion</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Sciez & Excenevex</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Douvaine</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Lugrin & Meillerie</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Bons-en-Chablais</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" /> Agglomération Grand Genève</div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
