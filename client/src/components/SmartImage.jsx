import React, { useState, useEffect } from 'react';
import { Compass, MapPin, Sparkles, Camera } from 'lucide-react';

// Curated high-res Unsplash travel photos by vibe/category for rock-solid fallbacks
const KEYWORD_FALLBACKS = [
  { keywords: ['beach', 'goa', 'island', 'bali', 'maldives', 'tropical', 'sea', 'coast', 'phuket'], url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['mountain', 'himalaya', 'sikkim', 'alps', 'switzerland', 'nepal', 'ladakh', 'valley'], url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['paris', 'france', 'eiffel', 'europe'], url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['dubai', 'uae', 'skyline', 'city', 'new york', 'london', 'singapore', 'tokyo'], url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['temple', 'kyoto', 'japan', 'shrine', 'culture', 'heritage', 'varanasi', 'taj mahal', 'india'], url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['desert', 'rajasthan', 'jaipur', 'dunes', 'safari', 'egypt'], url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80' },
  { keywords: ['lake', 'venice', 'italy', 'river', 'canals', 'water'], url: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80' }
];

const GENERAL_TRAVEL_PHOTOS = [
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80'
];

export default function SmartImage({ destination = 'Travel Destination', alt = '', className = '', height = 'h-52' }) {
  const [imgSrc, setImgSrc] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGradientFallback, setIsGradientFallback] = useState(false);

  // Helper to pick best keyword fallback photo
  const getKeywordFallbackUrl = (destText) => {
    const lower = (destText || '').toLowerCase();
    for (const item of KEYWORD_FALLBACKS) {
      if (item.keywords.some(k => lower.includes(k))) {
        return item.url;
      }
    }
    // Deterministic pick from general list based on string hash
    let hash = 0;
    for (let i = 0; i < lower.length; i++) {
      hash = lower.charCodeAt(i) + ((hash << 5) - hash);
    }
    return GENERAL_TRAVEL_PHOTOS[Math.abs(hash) % GENERAL_TRAVEL_PHOTOS.length];
  };

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setIsGradientFallback(false);

    // Clean destination name for Wikipedia API search (e.g. "Paris, France" -> "Paris")
    const cleanCity = (destination || '').split(',')[0].trim();

    async function fetchDestinationPhoto() {
      try {
        if (!cleanCity) {
          throw new Error('Empty destination');
        }

        // 1. Fetch from Wikipedia free public REST API for exact city/landmark photo
        const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanCity)}`;
        const res = await fetch(wikiUrl);
        if (res.ok) {
          const data = await res.json();
          // Use high-res original image if available, otherwise thumbnail
          const photoUrl = data.originalimage?.source || data.thumbnail?.source;
          if (photoUrl && isMounted) {
            setImgSrc(photoUrl);
            setIsLoading(false);
            return;
          }
        }

        // 2. If Wikipedia didn't have an exact photo, try keyword fallback
        if (isMounted) {
          setImgSrc(getKeywordFallbackUrl(destination));
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setImgSrc(getKeywordFallbackUrl(destination));
          setIsLoading(false);
        }
      }
    }

    fetchDestinationPhoto();

    return () => {
      isMounted = false;
    };
  }, [destination]);

  const handleError = () => {
    // If the fetched URL fails to load, try our reliable keyword fallback first, then gradient
    const fallback = getKeywordFallbackUrl(destination);
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    } else {
      setIsGradientFallback(true);
    }
  };

  if (isGradientFallback) {
    return (
      <div className={`w-full ${height} ${className} bg-gradient-to-br from-primary-700 via-primary-800 to-slate-900 flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden group`}>
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-3 shadow-lg border border-white/20 transform group-hover:scale-110 transition-transform duration-300">
          <Compass className="w-7 h-7 text-primary-300 animate-spin-slow" />
        </div>
        <h4 className="font-display font-bold text-lg tracking-tight z-10 line-clamp-1">{destination}</h4>
        <div className="flex items-center gap-1.5 text-xs text-primary-200 mt-1 z-10">
          <MapPin className="w-3.5 h-3.5" />
          <span>Explore with TripCraft AI</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${height} ${className} bg-slate-100 dark:bg-slate-800 flex items-center justify-center`}>
      {isLoading && (
        <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center">
          <Camera className="w-6 h-6 text-slate-400 animate-bounce" />
        </div>
      )}
      {imgSrc && (
        <img
          src={imgSrc}
          alt={alt || destination}
          onError={handleError}
          onLoad={() => setIsLoading(false)}
          className={`w-full h-full object-cover transition-all duration-700 hover:scale-105 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none opacity-60"></div>
    </div>
  );
}
