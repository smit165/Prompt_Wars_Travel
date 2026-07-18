import React, { useState } from 'react';
import { Compass, Sparkles, Sun, Moon, MapPin, Calendar, DollarSign, CheckSquare, FileText, Menu, X, Ticket, Building2 } from 'lucide-react';

const STEPS = [
  { id: 'preferences', label: 'Preferences', icon: Compass },
  { id: 'travelDetails', label: 'Flight/Train PNR', icon: Ticket },
  { id: 'suggestions', label: 'Destination', icon: MapPin },
  { id: 'itinerary', label: 'Itinerary', icon: Calendar },
  { id: 'budget', label: 'Budget', icon: DollarSign },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'packing', label: 'Packing', icon: CheckSquare },
  { id: 'summary', label: 'Summary', icon: FileText }
];

export default function Navbar({ currentStep, onStepChange, isDarkMode, onToggleDarkMode, hasData }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Determine highest accessible step index if data exists
  const canAccessStep = (stepId) => {
    if (stepId === 'preferences' || stepId === 'travelDetails') return true;
    if (stepId === 'suggestions' && hasData) return true;
    if (['itinerary', 'budget', 'hotels', 'packing', 'summary'].includes(stepId) && hasData) return true;
    return false;
  };

  return (
    <header className="glass-header w-full transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo & Wordmark */}
        <div 
          onClick={() => onStepChange('preferences')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-700 to-primary-500 flex items-center justify-center text-white shadow-lg shadow-primary-700/30 transform group-hover:scale-105 transition-all duration-300">
            <Compass className="w-6 h-6 animate-pulse-slow" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-primary-800 via-primary-700 to-accent-500 dark:from-primary-300 dark:via-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
                TripCraft AI
              </span>
              <Sparkles className="w-4 h-4 text-accent-500 animate-bounce" />
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-1 hidden sm:block">
              Next-Gen AI Travel Concierge
            </p>
          </div>
        </div>

        {/* Desktop Step Indicator */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isAccessible = canAccessStep(step.id);

            return (
              <button
                key={step.id}
                onClick={() => isAccessible && onStepChange(step.id)}
                disabled={!isAccessible}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-md shadow-primary-700/25 scale-102'
                    : isAccessible
                    ? 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700/60 cursor-pointer'
                    : 'text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-accent-300' : ''}`} />
                <span>{step.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right side controls: Dark mode & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onToggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 shadow-sm"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-amber-400 rotate-0 transition-transform duration-500" />
            ) : (
              <Moon className="w-5 h-5 text-primary-700 rotate-0 transition-transform duration-500" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Step Drawer / Pills */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 px-4 py-3 shadow-lg animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isAccessible = canAccessStep(step.id);

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    if (isAccessible) {
                      onStepChange(step.id);
                      setMobileMenuOpen(false);
                    }
                  }}
                  disabled={!isAccessible}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-primary-700 text-white shadow-sm'
                      : isAccessible
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-600 opacity-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
