import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Calendar, Users, DollarSign, Sparkles, ArrowRight, ArrowLeft, 
  Heart, Compass, Coffee, Zap, Shield, Smile, Briefcase, Sun, Mountain, 
  Utensils, Moon, ShoppingBag, Radio
} from 'lucide-react';
import toast from 'react-hot-toast';

const TRAVELER_TYPES = [
  { id: 'solo', label: 'Solo Traveler', icon: Smile, desc: 'Freedom to explore at your own rhythm' },
  { id: 'couple', label: 'Couple', icon: Heart, desc: 'Romantic getaways & shared memories' },
  { id: 'family', label: 'Family', icon: Shield, desc: 'Kid-friendly & comfortable activities' },
  { id: 'friends', label: 'Friends Group', icon: Users, desc: 'Fun adventures & social experiences' },
];

const PACES = [
  { id: 'Relaxed', label: 'Relaxed', icon: Coffee, desc: 'Plenty of downtime, 1-2 major sights per day' },
  { id: 'Balanced', label: 'Balanced', icon: Compass, desc: 'Optimal mix of exploration and rest' },
  { id: 'Packed', label: 'Packed', icon: Zap, desc: 'Maximum sightseeing from sunrise to sunset' },
];

const BUDGET_LEVELS = [
  { id: 'Budget', label: 'Budget / Backpacker', symbol: '$', desc: 'Hostels, local transit, street food & free parks' },
  { id: 'Mid-range', label: 'Mid-Range / Smart Comfort', symbol: '$$', desc: '3-4★ boutique stays, private rides & great dining' },
  { id: 'Luxury', label: 'Luxury / Premium', symbol: '$$$', desc: '5★ resorts, VIP tours, fine dining & private transfers' },
];

const INTERESTS_CHIPS = [
  { id: 'Adventure', label: 'Adventure & Sports', icon: Mountain },
  { id: 'Culture & History', label: 'Culture & History', icon: Compass },
  { id: 'Food', label: 'Culinary & Street Food', icon: Utensils },
  { id: 'Nightlife', label: 'Nightlife & Bars', icon: Moon },
  { id: 'Nature', label: 'Nature & Wildlife', icon: Sun },
  { id: 'Relaxation', label: 'Beaches & Wellness', icon: Coffee },
  { id: 'Shopping', label: 'Shopping & Markets', icon: ShoppingBag },
  { id: 'Offbeat', label: 'Offbeat & Hidden Gems', icon: Radio },
];

export default function PreferencesForm({ initialData, onSubmit, isGenerating, onNavigate }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    homeCity: initialData?.homeCity || 'Mumbai, India',
    destination: initialData?.destination || '',
    duration: initialData?.duration || 4,
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    travelersCount: initialData?.travelersCount || 2,
    travelerType: initialData?.travelerType || 'couple',
    budgetLevel: initialData?.budgetLevel || 'Mid-range',
    budgetAmount: initialData?.budgetAmount || '',
    interests: initialData?.interests || ['Culture & History', 'Food', 'Offbeat'],
    travelPace: initialData?.travelPace || 'Balanced'
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (id) => {
    setFormData(prev => {
      const exists = prev.interests.includes(id);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== id) };
      } else {
        return { ...prev, interests: [...prev.interests, id] };
      }
    });
  };

  const handleNext = () => {
    if (step === 1 && !formData.homeCity.trim()) {
      toast.error('Please enter your home location / starting city.');
      return;
    }
    if (step === 2 && (!formData.duration || formData.duration < 1 || formData.duration > 30)) {
      toast.error('Please enter a trip duration between 1 and 30 days.');
      return;
    }
    setStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrev = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.homeCity.trim()) {
      toast.error('Starting city is required!');
      return;
    }
    onSubmit(formData);
  };

  const stepTitles = [
    'Route & Destination',
    'Duration & Travel Dates',
    'Travelers & Pace',
    'Budget & Interests'
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Hero Banner Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/80 text-primary-800 dark:text-primary-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-primary-200 dark:border-primary-800/60">
          <Sparkles className="w-3.5 h-3.5 text-accent-500" />
          <span>AI Travel Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Design Your <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">Perfect Escape</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Tell us your travel vibe, group size, and preferences. Our advanced AI concierge will craft a hyper-tailored day-by-day itinerary in seconds.
        </p>
      </div>

      {/* Quick PNR & Tickets Banner */}
      {onNavigate && (
        <div className="mb-6 glass-card rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-primary-900/90 via-slate-900 to-indigo-950 text-white border-2 border-accent-500/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-accent-500/20 border border-accent-500/40 flex items-center justify-center text-accent-400 shrink-0">
              <span className="text-lg">✈️/🚆</span>
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-white">
                  Have a Flight ✈️ or Train 🚆 PNR / Boarding Pass?
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-500/30">
                  New Feature
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Look up seat assignment, platform number, boarding gate & live ticket status instantly.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('travelDetails')}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-sunset-500 hover:from-accent-600 hover:to-sunset-600 font-bold text-xs text-white shadow-md transition-all shrink-0 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Check Flight / Train PNR →</span>
          </button>
        </div>
      )}

      {/* Main Glass Form Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden transition-all duration-300">
        {/* Progress Bar & Step Tracker */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
              Step {step} of 4: {stepTitles[step - 1]}
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {Math.round((step / 4) * 100)}% Complete
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* STEP 1: Route & Destination */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                    Where are you starting from? (Home City) <span className="text-accent-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-primary-600 dark:text-primary-400" />
                    <input
                      type="text"
                      value={formData.homeCity}
                      onChange={(e) => handleChange('homeCity', e.target.value)}
                      placeholder="e.g., Mumbai, India or New York, USA"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-slate-900 dark:text-white font-medium transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                      Where do you want to go? (Destination)
                    </label>
                    <span className="text-xs font-semibold text-accent-500 dark:text-accent-400 bg-accent-50 dark:bg-accent-950/60 px-2.5 py-0.5 rounded-full border border-accent-200 dark:border-accent-800">
                      Optional — Auto-suggest if blank!
                    </span>
                  </div>
                  <div className="relative">
                    <Compass className="absolute left-4 top-3.5 w-5 h-5 text-accent-500" />
                    <input
                      type="text"
                      value={formData.destination}
                      onChange={(e) => handleChange('destination', e.target.value)}
                      placeholder="e.g., Kyoto, Japan or Goa, India (Leave empty for 3 AI curated recommendations!)"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-slate-900 dark:text-white font-medium transition-all"
                    />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5 pl-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                    <span>If left blank, our AI will inspect your budget & interests to recommend 3 dream destination options!</span>
                  </p>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Duration & Dates */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                    Trip Duration (Days): <span className="text-primary-600 dark:text-primary-400 font-extrabold text-lg">{formData.duration} Days</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={formData.duration}
                    onChange={(e) => handleChange('duration', parseInt(e.target.value) || 1)}
                    className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-2 font-medium">
                    <span>1 Day (Quick weekend)</span>
                    <span>7 Days (Full week)</span>
                    <span>14 Days (Grand tour)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Start Date (Optional)
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-primary-600 dark:text-primary-400" />
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleChange('startDate', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                      End Date (Optional)
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-primary-600 dark:text-primary-400" />
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleChange('endDate', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Travelers & Pace */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                      Who is traveling?
                    </label>
                    <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Total Travelers:</span>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={formData.travelersCount}
                        onChange={(e) => handleChange('travelersCount', Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-14 text-center font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg py-1 text-sm text-primary-700 dark:text-primary-300 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TRAVELER_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isSelected = formData.travelerType === type.id;
                      return (
                        <div
                          key={type.id}
                          onClick={() => handleChange('travelerType', type.id)}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
                            isSelected
                              ? 'border-primary-600 bg-primary-50/80 dark:bg-primary-950/50 shadow-md shadow-primary-700/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isSelected ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold ${isSelected ? 'text-primary-900 dark:text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                              {type.label}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{type.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">
                    Preferred Travel Pace
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PACES.map((pace) => {
                      const Icon = pace.icon;
                      const isSelected = formData.travelPace === pace.id;
                      return (
                        <div
                          key={pace.id}
                          onClick={() => handleChange('travelPace', pace.id)}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all text-center flex flex-col items-center justify-center ${
                            isSelected
                              ? 'border-accent-500 bg-accent-50/80 dark:bg-accent-950/50 shadow-md shadow-accent-500/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                            isSelected ? 'bg-accent-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <h4 className={`text-sm font-bold ${isSelected ? 'text-accent-900 dark:text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                            {pace.label}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{pace.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Budget & Interests */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">
                    Select Your Budget Tier
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                    {BUDGET_LEVELS.map((lvl) => {
                      const isSelected = formData.budgetLevel === lvl.id;
                      return (
                        <div
                          key={lvl.id}
                          onClick={() => handleChange('budgetLevel', lvl.id)}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-primary-600 bg-primary-50/80 dark:bg-primary-950/50 shadow-md shadow-primary-700/10'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <h4 className={`text-sm font-bold ${isSelected ? 'text-primary-900 dark:text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                              {lvl.label.split('/')[0]}
                            </h4>
                            <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                              isSelected ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            }`}>
                              {lvl.symbol}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{lvl.desc}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                      Optional Exact Target Budget (in ₹ or $):
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={formData.budgetAmount}
                        onChange={(e) => handleChange('budgetAmount', e.target.value)}
                        placeholder="e.g., 60,000 INR or $1,500 total"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Your Interests & Vibe (Select multi-chips)
                  </label>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    We will customize daily activities and local food discoveries to match these interests:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {INTERESTS_CHIPS.map((chip) => {
                      const Icon = chip.icon;
                      const isSelected = formData.interests.includes(chip.id);
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => toggleInterest(chip.id)}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-md shadow-primary-700/20 scale-102'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-400'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-accent-300' : 'text-slate-500 dark:text-slate-400'}`} />
                          <span>{chip.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons Footer */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-lg shadow-primary-700/25 hover:from-primary-600 hover:to-primary-500 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isGenerating}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-accent-600 via-accent-500 to-sunset-500 text-white shadow-xl shadow-accent-500/30 hover:shadow-accent-500/40 transition-all cursor-pointer transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-5 h-5 animate-spin-slow" />
                <span>{isGenerating ? 'AI Crafting Trip...' : 'Generate AI Dream Trip'}</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
