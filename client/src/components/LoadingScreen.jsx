import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, MapPin } from 'lucide-react';

const LOADING_FACTS = [
  "Finding secret alleys, historic quarters, and hidden gems...",
  "Calculating realistic day-by-day budget allocations & dining rates...",
  "Curating authentic local food specialties and top restaurants...",
  "Checking seasonal weather patterns and recommended clothing gear...",
  "Structuring optimal time-blocked morning, afternoon & evening plans...",
  "Polishing your custom master itinerary and interactive packing checklist..."
];

export default function LoadingScreen({ destination = 'Your Destination' }) {
  const [factIdx, setFactIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFactIdx(prev => (prev + 1) % LOADING_FACTS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="glass-card rounded-3xl p-8 sm:p-14 max-w-xl w-full relative overflow-hidden border-2 border-primary-500/30 shadow-2xl">
        {/* Animated Background Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl animate-pulse-slow"></div>

        {/* Plane Trajectory Animation Box */}
        <div className="relative w-36 h-36 mx-auto mb-8 flex items-center justify-center">
          {/* Dashed Orbit Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/40 animate-spin-slow"></div>
          <div className="absolute inset-3 rounded-full border border-primary-300/20"></div>

          {/* Center Globe/Compass */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary-700 to-primary-500 text-white flex items-center justify-center shadow-lg shadow-primary-700/40 z-10 animate-pulse-slow">
            <Compass className="w-10 h-10 animate-spin-slow" />
          </div>

          {/* Floating Plane on Orbit */}
          <div className="absolute -top-3 right-4 bg-accent-500 text-white p-2.5 rounded-full shadow-lg animate-bounce">
            <span className="text-lg leading-none">✈️</span>
          </div>
        </div>

        {/* Title */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-100 dark:bg-primary-950/80 text-primary-800 dark:text-primary-300 text-xs font-bold mb-3 border border-primary-200 dark:border-primary-800">
          <Sparkles className="w-3.5 h-3.5 text-accent-500 animate-spin-slow" />
          <span>AI Concierge Active</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
          Crafting Your Trip to <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">{destination || 'Dream Destination'}</span>
        </h3>

        {/* Rotating Status Text */}
        <div className="h-16 flex items-center justify-center my-4 px-4 bg-slate-50/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-all duration-300 animate-fadeIn">
            ✨ {LOADING_FACTS[factIdx]}
          </p>
        </div>

        {/* Progress Bar Animation */}
        <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mt-6">
          <div className="h-full bg-gradient-to-r from-primary-600 via-primary-400 to-accent-500 rounded-full animate-pulse w-3/4"></div>
        </div>
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mt-2 uppercase tracking-wider">
          Orchestrated with advanced generative intelligence
        </p>
      </div>
    </div>
  );
}
