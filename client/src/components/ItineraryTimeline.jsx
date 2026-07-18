import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, DollarSign, Utensils, Sun, Compass, Moon, 
  ChevronDown, ChevronUp, MapPin, Sparkles, CheckCircle2, Layers
} from 'lucide-react';

export default function ItineraryTimeline({ itinerary = [], destination, currency = 'INR', onNext, onPrev }) {
  const [activeDay, setActiveDay] = useState('ALL'); // 'ALL' or day number
  const [expandedDays, setExpandedDays] = useState(
    itinerary.reduce((acc, item) => ({ ...acc, [item.day]: true }), {})
  );

  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="glass-card rounded-3xl p-10">
          <Calendar className="w-16 h-16 text-primary-600 mx-auto mb-4 opacity-70" />
          <h3 className="text-2xl font-bold mb-2">No Itinerary Available</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Please generate a trip plan first.</p>
          {onPrev && (
            <button onClick={onPrev} className="px-6 py-3 rounded-2xl bg-primary-700 text-white font-bold">
              Go Back
            </button>
          )}
        </div>
      </div>
    );
  }

  const toggleDay = (dayNum) => {
    setExpandedDays(prev => ({ ...prev, [dayNum]: !prev[dayNum] }));
  };

  const toggleAll = (expand) => {
    const next = {};
    itinerary.forEach(item => { next[item.day] = expand; });
    setExpandedDays(next);
  };

  const formatCost = (cost) => {
    if (typeof cost !== 'number' && !cost) return 'Free';
    const sym = currency === 'INR' || currency === '₹' ? '₹' : '$';
    return `${sym}${Number(cost).toLocaleString()}`;
  };

  const getTimeIcon = (timeOfDay) => {
    const t = (timeOfDay || '').toLowerCase();
    if (t.includes('morn')) return <Sun className="w-4 h-4 text-amber-500" />;
    if (t.includes('after')) return <Compass className="w-4 h-4 text-primary-500" />;
    return <Moon className="w-4 h-4 text-indigo-400" />;
  };

  const displayedItinerary = activeDay === 'ALL' 
    ? itinerary 
    : itinerary.filter(item => item.day === Number(activeDay));

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/80 text-primary-800 dark:text-primary-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-primary-200 dark:border-primary-800/60">
          <Calendar className="w-3.5 h-3.5 text-accent-500" />
          <span>Day-by-Day Masterplan</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Your Itinerary for <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">{destination?.name || 'Your Dream Escape'}</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Time-blocked daily activities with approximate durations, costs, and curated local culinary recommendations.
        </p>
      </div>

      {/* Day Tabs & Controls Bar */}
      <div className="glass-card rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveDay('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex-shrink-0 ${
              activeDay === 'ALL'
                ? 'bg-primary-700 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All Days ({itinerary.length})
          </button>
          {itinerary.map(item => (
            <button
              key={`tab-day-${item.day}`}
              onClick={() => {
                setActiveDay(item.day);
                setExpandedDays(prev => ({ ...prev, [item.day]: true }));
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex-shrink-0 ${
                activeDay === item.day
                  ? 'bg-gradient-to-r from-accent-600 to-sunset-500 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Day {item.day}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => toggleAll(true)}
            className="text-xs font-bold text-primary-700 dark:text-primary-400 hover:underline px-2.5 py-1"
          >
            Expand All
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <button
            onClick={() => toggleAll(false)}
            className="text-xs font-bold text-slate-500 hover:underline px-2.5 py-1"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Vertical Timeline Accordion */}
      <div className="space-y-6">
        {displayedItinerary.map((dayItem) => {
          const isExpanded = !!expandedDays[dayItem.day];
          return (
            <div 
              key={`day-card-${dayItem.day}`}
              className="glass-card rounded-3xl overflow-hidden transition-all duration-300 border border-slate-200/80 dark:border-slate-800 shadow-lg"
            >
              {/* Accordion Day Header */}
              <div
                onClick={() => toggleDay(dayItem.day)}
                className="p-6 bg-gradient-to-r from-slate-100/80 via-white/50 to-transparent dark:from-slate-800/80 dark:via-slate-900/50 flex items-center justify-between cursor-pointer select-none hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-700 to-primary-500 text-white flex flex-col items-center justify-center font-extrabold shadow-md shadow-primary-700/20">
                    <span className="text-[10px] uppercase tracking-wider opacity-80 -mb-1">Day</span>
                    <span className="text-xl">{dayItem.day}</span>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      {dayItem.title || `Day ${dayItem.day} Exploration`}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                        {dayItem.activities?.length || 0} Time-blocked activities
                      </span>
                      {dayItem.foodRecommendation && (
                        <span className="flex items-center gap-1 text-accent-600 dark:text-accent-400">
                          <Utensils className="w-3.5 h-3.5" />
                          Local Food Pick Included
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Toggle Day Details"
                  className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 shadow-sm transition-transform duration-300"
                >
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {/* Day Content Body */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                      {/* Activities Timeline */}
                      <div className="relative pl-6 sm:pl-8 border-l-2 border-primary-500/30 dark:border-primary-500/20 ml-3 sm:ml-4 space-y-8 my-6">
                        {(dayItem.activities || []).map((act, actIdx) => (
                          <div key={`act-${actIdx}`} className="relative group">
                            {/* Timeline Node Circle */}
                            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-7 h-7 rounded-full bg-white dark:bg-slate-900 border-4 border-primary-600 dark:border-primary-400 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                              {getTimeIcon(act.timeOfDay)}
                            </div>

                            {/* Activity Card */}
                            <div className="bg-slate-50/80 dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200/70 dark:border-slate-700/60 hover:border-primary-400/60 transition-all shadow-sm">
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                  <span className="px-2.5 py-0.5 rounded-md bg-primary-100 dark:bg-primary-950 text-primary-800 dark:text-primary-300 text-[11px] font-bold uppercase tracking-wider">
                                    {act.timeOfDay || 'Activity'}
                                  </span>
                                  {act.duration && (
                                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                                      {act.duration}
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                                  <DollarSign className="w-3.5 h-3.5" />
                                  <span>Est. Cost: {formatCost(act.estCost)}</span>
                                </div>
                              </div>

                              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                {act.activity}
                              </h4>
                              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                {act.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Local Food Recommendation Box */}
                      {dayItem.foodRecommendation && (
                        <div className="mt-8 bg-gradient-to-r from-amber-50 via-orange-50/60 to-accent-50/50 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-accent-950/30 rounded-2xl p-5 border-2 border-amber-200/80 dark:border-amber-800/60 flex items-start gap-4 shadow-sm">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-accent-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-500/20">
                            <Utensils className="w-6 h-6 animate-bounce" />
                          </div>
                          <div>
                            <h5 className="text-base font-black text-amber-900 dark:text-amber-200 flex items-center gap-1.5 mb-1">
                              <span>Local Food Discovery of the Day</span>
                              <Sparkles className="w-4 h-4 text-amber-500" />
                            </h5>
                            <p className="text-sm text-amber-800/90 dark:text-amber-300/90 leading-relaxed font-medium">
                              {dayItem.foodRecommendation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
        {onPrev && (
          <button
            onClick={onPrev}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-colors"
          >
            Back to Suggestions
          </button>
        )}
        {onNext && (
          <button
            onClick={onNext}
            className="px-8 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-lg shadow-primary-700/25 hover:from-primary-600 hover:to-primary-500 transition-all flex items-center gap-2 ml-auto"
          >
            <span>Proceed to Budget Estimate</span>
            <Sparkles className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
