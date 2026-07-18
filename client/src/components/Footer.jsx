import React from 'react';
import { Compass, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md py-8 px-4 sm:px-6 transition-colors duration-300 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Logo & Vibe */}
        <div className="flex items-center gap-2.5 select-none">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-700 to-primary-500 flex items-center justify-center text-white shadow-sm">
            <Compass className="w-4 h-4" />
          </div>
          <span className="font-display font-extrabold text-base tracking-tight bg-gradient-to-r from-primary-800 via-primary-700 to-accent-500 dark:from-primary-300 dark:via-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
            TripCraft AI
          </span>
          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
            v1.0 Demo
          </span>
        </div>

        {/* Hackathon Credit Line (Mandatory) */}
        <div className="text-center sm:text-right">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-center sm:justify-end gap-1.5 flex-wrap">
            <span>Built for</span>
            <span className="font-extrabold text-primary-700 dark:text-primary-300">Prompt Wars</span>
            <span>–</span>
            <span className="font-extrabold bg-gradient-to-r from-accent-600 to-sunset-500 bg-clip-text text-transparent">
              Hack to Skill x Marwadi University
            </span>
            <Sparkles className="w-3.5 h-3.5 text-accent-500 inline" />
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            Powered by Generative AI • Zero manual debugging required
          </p>
        </div>

      </div>
    </footer>
  );
}
