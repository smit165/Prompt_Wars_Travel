import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sun, DollarSign, Sparkles, ArrowRight, CheckCircle2, Compass, Heart } from 'lucide-react';
import SmartImage from './SmartImage.jsx';

export default function DestinationSuggestions({ suggestions = [], onSelect, onBack, isGenerating }) {
  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <Compass className="w-16 h-16 text-primary-600 mx-auto mb-4 animate-spin-slow opacity-80" />
          <h3 className="text-2xl font-bold mb-2">No Suggestions Found</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
            We couldn't load destination suggestions right now. You can return to preferences or try generating directly.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-2xl bg-primary-700 text-white font-bold hover:bg-primary-600 transition-colors"
          >
            Back to Preferences
          </button>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      {/* Header Banner */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-100 dark:bg-accent-950/80 text-accent-800 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-accent-200 dark:border-accent-800/60">
          <Sparkles className="w-3.5 h-3.5 text-accent-500 animate-bounce" />
          <span>AI Curated Matches</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Your Top 3 <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">Dream Destinations</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Based on your travel dates, budget tier, and selected vibe, our AI concierge analyzed global hotspots to handpick these 3 tailored destinations. Click any card to build your full day-by-day itinerary!
        </p>
      </div>

      {/* 3 Destination Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {suggestions.map((item, idx) => {
          const isTopMatch = idx === 0;
          return (
            <motion.div
              key={`${item.name}-${idx}`}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`glass-card rounded-3xl overflow-hidden flex flex-col justify-between border-2 transition-all group cursor-pointer relative ${
                isTopMatch
                  ? 'border-accent-500/80 shadow-2xl shadow-accent-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-primary-500/60'
              }`}
              onClick={() => !isGenerating && onSelect(item)}
            >
              {/* Top Badge for #1 Match */}
              {isTopMatch && (
                <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-accent-600 to-sunset-500 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>#1 Top Match</span>
                </div>
              )}

              <div>
                {/* Image Header */}
                <SmartImage
                  destination={`${item.name}, ${item.country}`}
                  height="h-56"
                  className="rounded-t-3xl"
                />

                {/* Content Box */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-primary-700 dark:text-primary-400 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.country || 'Global Hotspot'}</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                    "{item.reason}"
                  </p>

                  {/* Badges Box */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        Best Season:
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {item.bestSeason || 'Year-round'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                        Est. Daily Budget:
                      </span>
                      <span className="font-extrabold text-primary-700 dark:text-primary-300">
                        {item.dailyBudgetRange || 'Standard'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button CTA */}
              <div className="p-6 pt-0 mt-auto">
                <button
                  disabled={isGenerating}
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    isTopMatch
                      ? 'bg-gradient-to-r from-accent-600 via-accent-500 to-sunset-500 text-white shadow-lg shadow-accent-500/25 group-hover:shadow-accent-500/40'
                      : 'bg-primary-700 dark:bg-primary-600 text-white hover:bg-primary-600'
                  }`}
                >
                  <span>{isGenerating ? 'Generating...' : 'Select & Build Itinerary'}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom controls */}
      <div className="mt-12 text-center flex items-center justify-center gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
        >
          Change Preferences
        </button>
      </div>
    </div>
  );
}
