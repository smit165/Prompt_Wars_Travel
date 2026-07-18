import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, Square, Shirt, FileText, Smartphone, HeartPulse, 
  Sparkles, RotateCcw, CheckCircle2, ArrowRight, ArrowLeft, Shield, Compass 
} from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES_META = [
  { key: 'clothing', label: 'Clothing & Apparel', icon: Shirt, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-200 dark:border-blue-800' },
  { key: 'documents', label: 'Documents & Essentials', icon: FileText, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800' },
  { key: 'electronics', label: 'Electronics & Gadgets', icon: Smartphone, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-200 dark:border-purple-800' },
  { key: 'healthAndToiletries', label: 'Health & Toiletries', icon: HeartPulse, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/40', border: 'border-rose-200 dark:border-rose-800' },
  { key: 'destinationSpecific', label: 'Destination-Specific Gear', icon: Compass, color: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-50 dark:bg-primary-950/40', border: 'border-primary-200 dark:border-primary-800' }
];

export default function PackingChecklist({ checklist, destinationName, onNext, onPrev }) {
  const [checkedItems, setCheckedItems] = useState(() => {
    // Try restoring from localStorage
    try {
      const saved = localStorage.getItem(`packing_${destinationName || 'trip'}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(`packing_${destinationName || 'trip'}`, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors
    }
  }, [checkedItems, destinationName]);

  if (!checklist) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="glass-card rounded-3xl p-10">
          <CheckSquare className="w-16 h-16 text-primary-600 mx-auto mb-4 opacity-70" />
          <h3 className="text-2xl font-bold mb-2">No Packing Checklist Found</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Generate your itinerary to unlock your smart checklist.</p>
          {onPrev && (
            <button onClick={onPrev} className="px-6 py-3 rounded-2xl bg-primary-700 text-white font-bold">
              Go Back
            </button>
          )}
        </div>
      </div>
    );
  }

  const toggleItem = (categoryKey, idx) => {
    const itemId = `${categoryKey}-${idx}`;
    setCheckedItems(prev => {
      const next = { ...prev, [itemId]: !prev[itemId] };
      if (next[itemId]) {
        toast.success(`Packed!`, { duration: 1200, icon: '🎒' });
      }
      return next;
    });
  };

  const handleSelectAllCategory = (categoryKey, items) => {
    const next = { ...checkedItems };
    const allChecked = items.every((_, idx) => checkedItems[`${categoryKey}-${idx}`]);
    items.forEach((_, idx) => {
      next[`${categoryKey}-${idx}`] = !allChecked;
    });
    setCheckedItems(next);
    toast.success(allChecked ? 'Category unchecked' : 'Category packed!', { duration: 1500 });
  };

  const handleReset = () => {
    setCheckedItems({});
    toast.success('Checklist reset.');
  };

  // Calculate total progress
  let totalCount = 0;
  let packedCount = 0;

  CATEGORIES_META.forEach(cat => {
    const items = checklist[cat.key] || [];
    totalCount += items.length;
    items.forEach((_, idx) => {
      if (checkedItems[`${cat.key}-${idx}`]) packedCount += 1;
    });
  });

  const progressPercent = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      {/* Header Banner */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/80 text-primary-800 dark:text-primary-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-primary-200 dark:border-primary-800/60">
          <CheckSquare className="w-3.5 h-3.5 text-accent-500" />
          <span>Smart Packing Concierge</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Packing Checklist for <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">{destinationName || 'Your Trip'}</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          AI-generated checklist customized for local climate and daily activities. Your progress is automatically saved!
        </p>
      </div>

      {/* Progress Bar Header Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8 border-2 border-primary-500/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
              <span>Packing Progress</span>
              {progressPercent === 100 && (
                <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Ready!
                </span>
              )}
            </h3>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
              <span className="text-primary-700 dark:text-primary-300 font-black text-base">{packedCount}</span> of <span className="font-bold">{totalCount}</span> items packed ({progressPercent}%)
            </p>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 transition-colors self-end sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset List</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-gradient-to-r from-primary-600 via-emerald-500 to-accent-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES_META.map((cat) => {
          const items = checklist[cat.key] || [];
          if (items.length === 0) return null;

          const Icon = cat.icon;
          const catPackedCount = items.filter((_, idx) => checkedItems[`${cat.key}-${idx}`]).length;
          const isAllCategoryPacked = catPackedCount === items.length && items.length > 0;

          return (
            <div
              key={cat.key}
              className={`glass-card rounded-3xl p-6 border transition-all ${
                isAllCategoryPacked 
                  ? 'border-emerald-500/50 bg-emerald-50/20 dark:bg-emerald-950/10 shadow-md' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${cat.bg} border ${cat.border} flex items-center justify-center ${cat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{cat.label}</span>
                    </h4>
                    <span className="text-xs text-slate-500 font-semibold">
                      {catPackedCount} / {items.length} packed
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectAllCategory(cat.key, items)}
                  className="text-xs font-bold text-primary-700 dark:text-primary-400 hover:underline px-2.5 py-1"
                >
                  {isAllCategoryPacked ? 'Uncheck All' : 'Check All'}
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {items.map((itemText, idx) => {
                  const itemId = `${cat.key}-${idx}`;
                  const isChecked = !!checkedItems[itemId];
                  return (
                    <div
                      key={itemId}
                      onClick={() => toggleItem(cat.key, idx)}
                      className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all select-none ${
                        isChecked
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-slate-400 dark:text-slate-500 line-through'
                          : 'bg-slate-50/80 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400 dark:text-slate-600" />
                        )}
                      </div>
                      <span className="text-sm font-medium leading-snug">{itemText}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
        {onPrev && (
          <button
            onClick={onPrev}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Budget</span>
          </button>
        )}
        {onNext && (
          <button
            onClick={onNext}
            className="px-8 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-accent-600 via-accent-500 to-sunset-500 text-white shadow-lg shadow-accent-500/30 hover:shadow-accent-500/40 transition-all flex items-center gap-2 ml-auto transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>View Final Trip Summary</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
