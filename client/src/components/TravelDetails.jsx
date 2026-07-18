import React, { useState } from 'react';
import { Plane, Train, CheckCircle2, AlertCircle, ArrowRight, RotateCcw, ShieldCheck, Ticket, Sparkles, Clock, MapPin, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TravelDetails({ onNext, onPrev }) {
  const [pnrInput, setPnrInput] = useState('');
  const [transportType, setTransportType] = useState('flight');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCheckStatus = async (e) => {
    e?.preventDefault();
    if (!pnrInput || pnrInput.trim().length < 5 || pnrInput.trim().length > 12) {
      setErrorMsg('Please enter a valid 6–10 character alphanumeric PNR / Boarding Pass number.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const apiBase = import.meta.env.PROD ? '' : 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/pnr/${encodeURIComponent(pnrInput.trim())}?type=${transportType}`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to verify PNR status.');
      }

      // Simulate a brief aesthetic delay so the user sees our nice themed loader
      setTimeout(() => {
        setResult(data);
        setLoading(false);
      }, 700);
    } catch (err) {
      setErrorMsg(err.message || 'Error communicating with verification service.');
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setPnrInput('');
    setErrorMsg('');
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 w-full animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-950/80 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
          <Ticket className="w-3.5 h-3.5" />
          <span>Travel Details & PNR Verification</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          Check Your Seat & Boarding Pass
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-2">
          Verify your flight or train reservations, inspect seat assignments, and preview departure details instantly.
        </p>
      </div>

      {/* Main Container Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden">
        {/* Top demo badge */}
        <div className="flex justify-end mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Demo Mode — Simulated for showcase purposes</span>
          </span>
        </div>

        {!result ? (
          <form onSubmit={handleCheckStatus} className="max-w-xl mx-auto space-y-6">
            {/* Transport Toggle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Select Transport Mode
              </label>
              <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => { setTransportType('flight'); setErrorMsg(''); }}
                  className={`flex items-center justify-center gap-2.5 py-3 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                    transportType === 'flight'
                      ? 'bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-md scale-102'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Plane className="w-4 h-4" />
                  <span>Flight ✈️</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setTransportType('train'); setErrorMsg(''); }}
                  className={`flex items-center justify-center gap-2.5 py-3 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                    transportType === 'train'
                      ? 'bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-md scale-102'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Train className="w-4 h-4" />
                  <span>Train 🚆</span>
                </button>
              </div>
            </div>

            {/* PNR Input */}
            <div>
              <label htmlFor="pnrNumber" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                PNR / Boarding Pass Number
              </label>
              <div className="relative">
                <input
                  id="pnrNumber"
                  type="text"
                  value={pnrInput}
                  onChange={(e) => { setPnrInput(e.target.value.toUpperCase()); setErrorMsg(''); }}
                  placeholder={transportType === 'flight' ? 'e.g., ABC12345 or 6E9921' : 'e.g., 4829103841'}
                  maxLength={12}
                  className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10 text-slate-900 dark:text-white font-mono font-bold text-lg tracking-wider placeholder:text-slate-400 placeholder:font-sans placeholder:font-normal transition-all outline-none uppercase shadow-inner"
                />
                <Ticket className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              </div>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 mt-2.5 text-xs text-rose-600 dark:text-rose-400 font-semibold"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-primary-700 via-primary-600 to-accent-600 text-white font-bold text-base shadow-lg shadow-primary-700/30 hover:shadow-xl hover:shadow-primary-700/40 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Checking Live Seat & Status...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Check Status & Preview Pass</span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Boarding Pass Ticket Reveal */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative">
                
                {/* Left Ticket Stub / Header Area */}
                <div className="md:col-span-8 p-6 sm:p-8 bg-gradient-to-br from-slate-50 to-slate-100/60 dark:from-slate-900/90 dark:to-slate-900 border-b md:border-b-0 md:border-r-2 border-dashed border-slate-300 dark:border-slate-700 relative">
                  
                  {/* Decorative Notches for Ticket Cutout effect */}
                  <div className="hidden md:block w-7 h-7 rounded-full bg-slate-50 dark:bg-slate-950 absolute -top-3.5 -right-3.5 border-b border-l border-slate-300 dark:border-slate-700 z-10"></div>
                  <div className="hidden md:block w-7 h-7 rounded-full bg-slate-50 dark:bg-slate-950 absolute -bottom-3.5 -right-3.5 border-t border-l border-slate-300 dark:border-slate-700 z-10"></div>

                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-primary-700 text-white flex items-center justify-center text-xl shadow-md">
                        {result.mode === 'flight' ? <Plane className="w-6 h-6" /> : <Train className="w-6 h-6" />}
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          {result.details?.carrierName}
                        </h4>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {result.details?.serviceType || result.details?.flightNumber || 'Direct Express'}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{result.status}</span>
                    </span>
                  </div>

                  {/* Key Info Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-6">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                        {result.mode === 'flight' ? 'Flight Number' : 'Train Coach'}
                      </span>
                      <span className="font-mono font-bold text-base text-slate-900 dark:text-white">
                        {result.details?.flightNumber || result.details?.coach || 'N/A'}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                        Seat / Berth
                      </span>
                      <span className="font-mono font-bold text-xl text-primary-700 dark:text-primary-300">
                        {result.details?.seatNumber}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                        Class / Type
                      </span>
                      <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                        {result.details?.classType || result.details?.berthType}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <Clock className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                      <span>Boarding: <strong className="text-slate-900 dark:text-white">{result.details?.boardingTime}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                      <span>{result.details?.boardingGate || result.details?.platform}</span>
                    </div>
                  </div>
                </div>

                {/* Right Stub Panel */}
                <div className="md:col-span-4 p-6 sm:p-8 bg-gradient-to-br from-primary-900 to-slate-950 text-white flex flex-col justify-between items-center text-center relative">
                  <div className="w-full">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-primary-300 mb-1">
                      PNR Code
                    </span>
                    <span className="font-mono font-extrabold text-2xl tracking-widest text-amber-300 bg-black/30 py-1.5 px-3 rounded-xl border border-white/10 block mb-4">
                      {result.pnr}
                    </span>
                    <span className="text-xs text-slate-300 block">
                      {result.details?.terminal || 'Verified Check-in Stub'}
                    </span>
                  </div>

                  <div className="my-6 py-4 px-3 rounded-2xl bg-white/10 backdrop-blur-xs w-full border border-white/15">
                    <span className="text-[11px] font-bold text-white block mb-0.5">
                      {result.mode === 'flight' ? 'Gate Opens' : 'Platform Check'}
                    </span>
                    <span className="font-mono font-bold text-sm text-primary-200">
                      30 Mins Prior
                    </span>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Check Another</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onPrev}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            ← Back to Preferences
          </button>

          <button
            type="button"
            onClick={onNext}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-primary-700 to-accent-600 text-white font-bold text-sm shadow-md shadow-primary-700/25 hover:shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Proceed to Next Step</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
