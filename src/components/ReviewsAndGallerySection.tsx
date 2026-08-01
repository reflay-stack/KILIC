import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, CheckCircle2, MessageSquare, Sparkles, SlidersHorizontal, Quote, ArrowRight } from 'lucide-react';
import { REVIEWS_LIST, BEFORE_AFTER_PROJECTS, COMPANY_INFO } from '../data/content';

export const ReviewsAndGallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'gallery'>('reviews');
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  return (
    <section id="avis-realisations" className="py-16 lg:py-24 bg-[#F8FAFC] text-[#1E293B] relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200 border border-slate-300 text-[#1E293B] text-xs font-extrabold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            <span>Confiance & Réalisations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            Avis Clients & Exemples de Chantiers
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Découvrez les retours de nos clients du Chablais et nos travaux de mise en conformité électrique réalisés à Thonon et Évian.
          </p>

          {/* Tab Filter Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-200 border border-slate-300 mt-4">
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                activeTab === 'reviews'
                  ? 'bg-[#F59E0B] text-[#1E293B] shadow-md'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Avis Clients Certifiés (5/5 ★)</span>
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                activeTab === 'gallery'
                  ? 'bg-[#F59E0B] text-[#1E293B] shadow-md'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Photos Avant / Après</span>
            </button>
          </div>
        </motion.div>

        {/* Content View 1: Customer Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-12">
            
            {/* Google Rating Header Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-6 rounded-3xl border border-slate-200 max-w-md mx-auto text-center flex flex-col items-center justify-center gap-2 shadow-xl"
            >
              <div className="flex items-center gap-1 text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#F59E0B]" />
                ))}
              </div>
              <div className="text-2xl font-black text-[#1E293B]">5.0 sur 5 ★</div>
              <p className="text-xs text-slate-500 font-medium">
                Basé sur les avis vérifiés des clients de Thonon-les-Bains, Évian et du Bas-Chablais.
              </p>
            </motion.div>

            {/* 3 Realistic Testimonial Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS_LIST.map((review, idx) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between relative hover:border-[#F59E0B] transition-all"
                >
                  <Quote className="w-8 h-8 text-[#F59E0B]/30 absolute top-4 right-4" />
                  
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 text-[#F59E0B] mb-3">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
                      ))}
                    </div>

                    {/* Service Type Tag */}
                    <span className="inline-block text-[11px] font-extrabold text-[#1E293B] bg-slate-100 px-3 py-1 rounded-full mb-3 border border-slate-200">
                      {review.serviceType}
                    </span>

                    {/* Comment text */}
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mb-6 font-medium">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* Author & Verification */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-extrabold text-[#1E293B]">{review.author}</div>
                      <div className="text-slate-500 text-[11px] font-medium">{review.location} • {review.date}</div>
                    </div>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-emerald-600 text-[11px] font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Vérifié
                      </span>
                    )}
                  </div>

                </motion.div>
              ))}
            </div>

          </div>
        )}

        {/* Content View 2: Interactive Before / After Gallery */}
        {activeTab === 'gallery' && (
          <div className="space-y-12">
            
            <div className="max-w-4xl mx-auto space-y-12">
              {BEFORE_AFTER_PROJECTS.map((project, idx) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-6"
                >
                  
                  {/* Project Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-extrabold text-[#F59E0B] uppercase tracking-wider">{project.category}</span>
                      <h3 className="text-xl font-bold text-[#1E293B]">{project.title}</h3>
                      <p className="text-xs text-slate-500">{project.location}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.highlights.map((h, i) => (
                        <span key={i} className="text-[11px] bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200">
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Slider Container */}
                  <div className="relative w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden select-none border border-slate-200 shadow-inner group">
                    {/* After Image (Background) */}
                    <img
                      src={project.afterImg}
                      alt={project.afterLabel}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-emerald-700 border border-emerald-200 shadow">
                      {project.afterLabel}
                    </div>

                    {/* Before Image (Clipped Overlay) */}
                    <div
                      className="absolute inset-y-0 left-0 overflow-hidden"
                      style={{ width: `${sliderPosition}%` }}
                    >
                      <img
                        src={project.beforeImg}
                        alt={project.beforeLabel}
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: '100%', height: '100%' }}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-[#F59E0B] border border-amber-500/30 shadow">
                        {project.beforeLabel}
                      </div>
                    </div>

                    {/* Slider Line Divider */}
                    <div
                      className="absolute inset-y-0 w-1 bg-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.8)] cursor-ew-resize"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#F59E0B] text-[#1E293B] flex items-center justify-center font-extrabold text-xs shadow-lg">
                        ↔
                      </div>
                    </div>

                    {/* Range Control Overlay */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPosition}
                      onChange={(e) => setSliderPosition(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                      aria-label="Glisser pour comparer avant et après"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <strong className="text-[#1E293B]">Détails du chantier :</strong> {project.description}
                  </p>

                </motion.div>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
