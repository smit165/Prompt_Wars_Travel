import React from 'react';
import { Building2, Star, Check, Sparkles, MapPin, ArrowRight, DollarSign, Award, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HotelsSection({ hotels = [], budgetLevel = 'Mid-range', currency = 'INR', destinationName = 'Your Destination', onNext, onPrev }) {
  const formatMoney = (val) => {
    const symbol = currency === 'INR' || currency === '₹' ? '₹' : '$';
    const num = Number(val) || 0;
    return `${symbol}${num.toLocaleString()}`;
  };

  // Helper to determine if hotel matches user budget tier
  const isBestMatch = (hotel) => {
    const typeLower = (hotel.type || '').toLowerCase();
    const budgetLower = (budgetLevel || '').toLowerCase();
    if (budgetLower.includes('luxury') && (typeLower.includes('luxury') || typeLower.includes('resort') || hotel.rating >= 4.7)) return true;
    if (budgetLower.includes('budget') && (typeLower.includes('budget') || typeLower.includes('hostel') || hotel.pricePerNight <= 3500)) return true;
    if (budgetLower.includes('mid') && (typeLower.includes('mid') || typeLower.includes('boutique') || (hotel.pricePerNight > 3000 && hotel.pricePerNight < 9000))) return true;
    return false;
  };

  const getBadgeStyle = (type) => {
    const lower = (type || '').toLowerCase();
    if (lower.includes('luxury') || lower.includes('resort')) {
      return 'bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
    }
    if (lower.includes('boutique')) {
      return 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    }
    if (lower.includes('budget') || lower.includes('hostel')) {
      return 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    }
    return 'bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 w-full animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/80 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
          <Building2 className="w-3.5 h-3.5" />
          <span>Curated Stays & Accommodation</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          Budget-Matched Hotels for {destinationName}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-2">
          AI-selected accommodations tailored exactly to your <strong className="text-primary-700 dark:text-primary-400">{budgetLevel}</strong> preference, featuring transparent nightly rates and localized perks.
        </p>
      </div>

      {/* Hotels Grid / Scrollable row */}
      {hotels.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center max-w-xl mx-auto border border-slate-200 dark:border-slate-800">
          <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3 animate-pulse" />
          <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-1">
            No Specific Hotels Found in Cache
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Click retry or proceed to inspect your complete checklist and trip summary.
          </p>
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-xl bg-primary-700 text-white font-bold text-xs shadow-md cursor-pointer"
          >
            Skip to Packing Checklist →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {hotels.map((hotel, idx) => {
            const best = isBestMatch(hotel) || idx === 0; // ensure at least 1 highlighted if matching unclear
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden border-2 ${
                  best
                    ? 'border-accent-500 shadow-xl shadow-accent-500/10 dark:shadow-accent-500/5 ring-4 ring-accent-500/10'
                    : 'border-slate-200/80 dark:border-slate-800/80 shadow-md hover:shadow-lg'
                }`}
              >
                {/* Best Match Ribbon */}
                {best && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-500 text-white font-bold text-[10px] uppercase tracking-wider shadow-md animate-pulse-slow">
                      <Award className="w-3 h-3" />
                      <span>Best Match</span>
                    </span>
                  </div>
                )}

                <div>
                  {/* Type Badge */}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-4 ${getBadgeStyle(hotel.type)}`}>
                    {hotel.type || 'Recommended Stay'}
                  </span>

                  {/* Hotel Name & Rating */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                      {hotel.name || `Hotel ${idx + 1}`}
                    </h3>
                  </div>

                  {/* Rating & Area */}
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <div className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{hotel.rating || '4.5'}</span>
                    </div>
                    {hotel.locationArea && (
                      <div className="flex items-center gap-1 line-clamp-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{hotel.locationArea}</span>
                      </div>
                    )}
                  </div>

                  {/* Price */}
                  <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60 mb-4 flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Nightly Rate</span>
                    <div>
                      <span className="font-display font-extrabold text-xl text-primary-700 dark:text-primary-300">
                        {formatMoney(hotel.pricePerNight)}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium ml-1">/ night</span>
                    </div>
                  </div>

                  {/* Why Recommended line */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-4 bg-primary-50/50 dark:bg-primary-950/30 p-2.5 rounded-xl border border-primary-100 dark:border-primary-900/40">
                    "{hotel.whyRecommended || 'Ideal location with premium comfort and outstanding traveler reviews.'}"
                  </p>
                </div>

                {/* Amenities Chips */}
                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/60">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Included Amenities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(hotel.amenities || ['WiFi Included', 'Complimentary Breakfast', 'AC / Heating']).slice(0, 3).map((amenity, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        <Check className="w-3 h-3 text-primary-600 dark:text-primary-400" />
                        <span>{amenity}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onPrev}
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          ← Back to Budget Estimate
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-primary-700 to-accent-600 text-white font-bold text-sm shadow-md shadow-primary-700/25 hover:shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Proceed to Packing Checklist</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
