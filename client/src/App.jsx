import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { RotateCcw, AlertTriangle, Compass } from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import PreferencesForm from './components/PreferencesForm.jsx';
import DestinationSuggestions from './components/DestinationSuggestions.jsx';
import ItineraryTimeline from './components/ItineraryTimeline.jsx';
import BudgetBreakdown from './components/BudgetBreakdown.jsx';
import PackingChecklist from './components/PackingChecklist.jsx';
import TripSummary from './components/TripSummary.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Footer from './components/Footer.jsx';
import TravelDetails from './components/TravelDetails.jsx';
import HotelsSection from './components/HotelsSection.jsx';

export default function App() {
  const [currentStep, setCurrentStep] = useState('preferences');
  const [preferences, setPreferences] = useState(null);
  const [tripData, setTripData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorState, setErrorState] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme_dark_mode');
      return saved !== null ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme_dark_mode', JSON.stringify(isDarkMode));
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Main API call handler to Express backend
  const handleGenerateTrip = async (formData, selectedDestination = null) => {
    setIsGenerating(true);
    setErrorState(null);
    const targetPayload = { ...formData, selectedDestination: selectedDestination?.name || formData.destination || '' };
    setPreferences(targetPayload);

    try {
      const apiBase = import.meta.env.PROD ? '' : 'http://localhost:5000';
      const response = await fetch(`${apiBase}/api/generate-trip`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(targetPayload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to generate trip plan from AI server.');
      }

      const data = result.data;
      setTripData(data);

      // Routing logic: if user didn't specify destination initially and we have suggestions, go to suggestions
      if (!selectedDestination && (!formData.destination || !formData.destination.trim()) && data.destinationSuggestions?.length > 0) {
        setCurrentStep('suggestions');
        toast.success('Generated 3 dream suggestions! Click any card to build full itinerary.', { duration: 3500 });
      } else {
        // We have exact destination or selected one
        setCurrentStep('itinerary');
        toast.success('Your day-by-day itinerary is ready! 🎉', { duration: 3000 });
      }
    } catch (err) {
      console.error('API Error:', err);
      setErrorState(err.message || 'Could not connect to backend server. Ensure server is running on port 5000.');
      toast.error('Trip generation failed. Please try retrying.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    if (!preferences) return;
    toast.loading(`Building master itinerary for ${suggestion.name}...`, { duration: 1500 });
    handleGenerateTrip(preferences, suggestion);
  };

  const handleRetry = () => {
    if (preferences) {
      handleGenerateTrip(preferences, { name: preferences.selectedDestination || preferences.destination });
    } else {
      setCurrentStep('preferences');
      setErrorState(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Toaster position="bottom-right" toastOptions={{ className: 'dark:bg-slate-800 dark:text-white font-medium rounded-xl shadow-xl' }} />

      {/* Navigation Topbar */}
      <Navbar
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        hasData={!!tripData}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center w-full relative">
        {isGenerating ? (
          <LoadingScreen destination={preferences?.selectedDestination || preferences?.destination || 'Dream Escape'} />
        ) : errorState ? (
          <div className="max-w-xl mx-auto py-16 px-4 text-center">
            <div className="glass-card rounded-3xl p-8 sm:p-12 border-2 border-rose-500/30">
              <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4 shadow-md">
                <AlertTriangle className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Generation Interrupted</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                {errorState}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={handleRetry}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-700 text-white font-bold text-sm hover:bg-primary-600 transition-colors shadow-md cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retry AI Generation</span>
                </button>
                <button
                  onClick={() => { setErrorState(null); setCurrentStep('preferences'); }}
                  className="px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-300 transition-colors cursor-pointer"
                >
                  Edit Preferences
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {currentStep === 'preferences' && (
              <PreferencesForm
                initialData={preferences}
                onSubmit={handleGenerateTrip}
                isGenerating={isGenerating}
                onNavigate={setCurrentStep}
              />
            )}

            {currentStep === 'travelDetails' && (
              <TravelDetails
                onNext={() => {
                  if (tripData) {
                    tripData.destinationSuggestions?.length > 0 ? setCurrentStep('suggestions') : setCurrentStep('itinerary');
                  } else {
                    setCurrentStep('preferences');
                  }
                }}
                onPrev={() => setCurrentStep('preferences')}
              />
            )}

            {currentStep === 'suggestions' && (
              <DestinationSuggestions
                suggestions={tripData?.destinationSuggestions || []}
                onSelect={handleSelectSuggestion}
                onBack={() => setCurrentStep('preferences')}
                isGenerating={isGenerating}
              />
            )}

            {currentStep === 'itinerary' && (
              <ItineraryTimeline
                itinerary={tripData?.itinerary || []}
                destination={tripData?.destination || { name: preferences?.selectedDestination || preferences?.destination }}
                currency={tripData?.budget?.currency || 'INR'}
                onNext={() => setCurrentStep('budget')}
                onPrev={() => tripData?.destinationSuggestions?.length > 0 ? setCurrentStep('suggestions') : setCurrentStep('preferences')}
              />
            )}

            {currentStep === 'budget' && (
              <BudgetBreakdown
                budget={tripData?.budget || {}}
                duration={preferences?.duration || tripData?.itinerary?.length || 4}
                travelersCount={preferences?.travelersCount || 2}
                onNext={() => setCurrentStep('hotels')}
                onPrev={() => setCurrentStep('itinerary')}
              />
            )}

            {currentStep === 'hotels' && (
              <HotelsSection
                hotels={tripData?.hotelRecommendations || []}
                budgetLevel={preferences?.budgetLevel || 'Mid-range'}
                currency={tripData?.budget?.currency || 'INR'}
                destinationName={tripData?.destination?.name || preferences?.selectedDestination || 'Your Destination'}
                onNext={() => setCurrentStep('packing')}
                onPrev={() => setCurrentStep('budget')}
              />
            )}

            {currentStep === 'packing' && (
              <PackingChecklist
                checklist={tripData?.packingChecklist || {}}
                destinationName={tripData?.destination?.name || preferences?.selectedDestination || 'Your Trip'}
                onNext={() => setCurrentStep('summary')}
                onPrev={() => setCurrentStep('hotels')}
              />
            )}

            {currentStep === 'summary' && (
              <TripSummary
                tripData={tripData}
                preferences={preferences}
                onNavigate={setCurrentStep}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
