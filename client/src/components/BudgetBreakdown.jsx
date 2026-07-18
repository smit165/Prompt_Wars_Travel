import React, { useState } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';
import { 
  DollarSign, PieChart as PieIcon, BarChart3, Users, Calendar, 
  Home, Utensils, Bus, Ticket, ShoppingBag, Sparkles, ArrowRight, ArrowLeft 
} from 'lucide-react';

const COLORS = [
  { name: 'Accommodation', color: '#0F766E', icon: Home },
  { name: 'Food & Dining', color: '#F97316', icon: Utensils },
  { name: 'Transport & Local', color: '#3B82F6', icon: Bus },
  { name: 'Activities & Entry', color: '#10B981', icon: Ticket },
  { name: 'Shopping & Misc', color: '#8B5CF6', icon: ShoppingBag }
];

export default function BudgetBreakdown({ budget, duration = 4, travelersCount = 2, onNext, onPrev }) {
  const [chartType, setChartType] = useState('pie'); // 'pie' or 'bar'

  if (!budget || !budget.breakdown) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="glass-card rounded-3xl p-10">
          <DollarSign className="w-16 h-16 text-emerald-600 mx-auto mb-4 opacity-70" />
          <h3 className="text-2xl font-bold mb-2">No Budget Data Available</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Please generate a trip plan to view budget estimates.</p>
          {onPrev && (
            <button onClick={onPrev} className="px-6 py-3 rounded-2xl bg-primary-700 text-white font-bold">
              Go Back
            </button>
          )}
        </div>
      </div>
    );
  }

  const currency = budget.currency || 'INR';
  const sym = currency === 'INR' || currency === '₹' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency + ' ';
  const isPerPerson = budget.perPerson !== false; // Default true if not explicitly false

  // Calculate scaled values
  const rawBreakdown = budget.breakdown;
  const rawTotal = budget.totalEstimate || (
    (rawBreakdown.accommodation || 0) +
    (rawBreakdown.food || 0) +
    (rawBreakdown.transport || 0) +
    (rawBreakdown.activities || 0) +
    (rawBreakdown.misc || 0)
  );

  // If perPerson is true, scale to total travelers for "Total Trip Cost" and divide by duration for "Per Day Cost"
  const totalCostForGroup = isPerPerson ? rawTotal * travelersCount : rawTotal;
  const costPerPerson = isPerPerson ? rawTotal : rawTotal / travelersCount;
  const costPerDayForGroup = totalCostForGroup / (duration || 1);
  const costPerDayPerPerson = costPerPerson / (duration || 1);

  const chartData = [
    { name: 'Accommodation', value: rawBreakdown.accommodation || 0, color: '#0F766E' },
    { name: 'Food & Dining', value: rawBreakdown.food || 0, color: '#F97316' },
    { name: 'Transport & Local', value: rawBreakdown.transport || 0, color: '#3B82F6' },
    { name: 'Activities & Entry', value: rawBreakdown.activities || 0, color: '#10B981' },
    { name: 'Shopping & Misc', value: rawBreakdown.misc || 0, color: '#8B5CF6' }
  ].filter(item => item.value > 0);

  const formatCurrency = (val) => `${sym}${Math.round(val).toLocaleString()}`;

  // Custom tooltip for chart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = Math.round((data.value / rawTotal) * 100);
      return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-xl shadow-xl">
          <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">{data.name}</p>
          <p className="text-sm font-extrabold text-primary-600 dark:text-primary-400">
            {formatCurrency(data.value)} ({percentage}%)
          </p>
          {isPerPerson && (
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              Group total: {formatCurrency(data.value * travelersCount)}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      {/* Header Banner */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-emerald-200 dark:border-emerald-800/60">
          <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
          <span>AI Financial Modeling</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Trip <span className="bg-gradient-to-r from-primary-600 via-emerald-500 to-accent-500 bg-clip-text text-transparent">Budget Estimate</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Interactive expenditure breakdown derived directly from AI insights, scaled for {travelersCount} traveler(s) over {duration} days.
        </p>
      </div>

      {/* Top Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="glass-card rounded-3xl p-6 border-2 border-primary-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Group Estimate ({travelersCount} Travelers)
            </span>
            <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center text-primary-700 dark:text-primary-300">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {formatCurrency(totalCostForGroup)}
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-primary-600" />
            <span>{formatCurrency(costPerPerson)} per person</span>
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 border-2 border-emerald-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Daily Group Run-rate
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {formatCurrency(costPerDayForGroup)}
            <span className="text-sm font-normal text-slate-500">/day</span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>{formatCurrency(costPerDayPerPerson)} per person/day</span>
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 border-2 border-accent-500/20 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Budget Tier & Vibe
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-accent-100 dark:bg-accent-950 text-accent-700 dark:text-accent-300 text-xs font-black">
                {currency}
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              Smart Allocation
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Numbers optimized for real local pricing trends.
          </p>
        </div>
      </div>

      {/* Chart Section + Category List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Chart Card */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Expense Distribution</span>
            </h3>
            
            {/* Chart Type Toggle */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setChartType('pie')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  chartType === 'pie'
                    ? 'bg-primary-700 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <PieIcon className="w-3.5 h-3.5" />
                <span>Pie Chart</span>
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  chartType === 'bar'
                    ? 'bg-primary-700 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Bar Chart</span>
              </button>
            </div>
          </div>

          <div className="w-full h-80 sm:h-96">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'pie' ? (
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    layout="horizontal" 
                    verticalAlign="bottom" 
                    align="center"
                    formatter={(value) => <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{value}</span>}
                  />
                </PieChart>
              ) : (
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} 
                    angle={-20} 
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`bar-cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Breakdown List */}
        <div className="lg:col-span-5 space-y-3.5">
          {COLORS.map((item) => {
            const val = rawBreakdown[item.name.split(' ')[0].toLowerCase()] || 
                        rawBreakdown[item.name.toLowerCase()] || 
                        (item.name.includes('Accommodation') ? rawBreakdown.accommodation :
                         item.name.includes('Food') ? rawBreakdown.food :
                         item.name.includes('Transport') ? rawBreakdown.transport :
                         item.name.includes('Activities') ? rawBreakdown.activities :
                         rawBreakdown.misc) || 0;

            const percentage = rawTotal > 0 ? Math.round((val / rawTotal) * 100) : 0;
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="glass-card rounded-2xl p-4 flex items-center justify-between border border-slate-200/70 dark:border-slate-800 hover:border-primary-400 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</h4>
                    <div className="w-24 sm:w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${percentage}%`, backgroundColor: item.color }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-base font-extrabold text-slate-900 dark:text-white">
                    {formatCurrency(val)}
                  </div>
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {percentage}% of budget
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
        {onPrev && (
          <button
            onClick={onPrev}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Itinerary</span>
          </button>
        )}
        {onNext && (
          <button
            onClick={onNext}
            className="px-8 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-lg shadow-primary-700/25 hover:from-primary-600 hover:to-primary-500 transition-all flex items-center gap-2 ml-auto"
          >
            <span>Proceed to Packing Checklist</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
