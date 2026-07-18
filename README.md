# ✈️ TripCraft AI — Next-Gen AI Travel Concierge & Planner

> **Built for Prompt Wars – Hack to Skill x Marwadi University**  
> A production-ready, full-stack AI travel planning web application designed with a premium, modern travel-tech design system.

---

## 🌟 Overview & Architecture

**TripCraft AI** transforms travel ideas into hyper-personalized, complete day-by-day travel itineraries in seconds. Combining modern generative AI capabilities with an immersive glassmorphic UI, responsive animations, and deep customization, TripCraft AI provides an end-to-end travel preparation experience.

### Folder Structure
```
/SMIT PROMPT WARS
├── /client                 # Frontend: React 18 + Vite + TailwindCSS + Framer Motion
│   ├── /src
│   │   ├── /components     # Navbar, PreferencesForm, DestinationSuggestions, ItineraryTimeline, BudgetBreakdown, PackingChecklist, TripSummary, SmartImage, LoadingScreen, Footer
│   │   ├── App.jsx         # State orchestration, step navigation, & API integration
│   │   └── main.jsx        # Root entry point with Tailwind layers
│   ├── index.html          # Google Fonts (Poppins, Sora, Inter) + Dark Mode ready
│   └── package.json
├── /server                 # Backend: Express + Node.js + AI Provider Abstraction
│   ├── /services
│   │   └── aiProvider.js   # Multi-provider AI engine (OpenAI, Gemini, Claude) with retry & JSON validation
│   ├── index.js            # Express server with CORS & /api/generate-trip endpoint
│   ├── .env.example        # Sample configuration variables
│   ├── .env                # Active configuration (add your key here)
│   └── package.json
└── README.md               # Documentation & quickstart guide
```

---

## 🚀 Quickstart Instructions (Run locally in 2 minutes)

The app is built to run immediately with zero manual debugging after following these steps:

### 1. Configure Backend Environment
Navigate to the `/server` folder and open `.env` (or copy `.env.example` to `.env`):
```bash
cd server
```
Set your preferred AI provider and API key inside `server/.env`:
```env
AI_PROVIDER=gemini       # Accepted values: openai, gemini, claude
AI_API_KEY=your_actual_api_key_here
PORT=5000
```

### 2. Install Dependencies
Open two terminal windows (one for server, one for client) or install sequentially:

**In Terminal 1 (Backend Server):**
```bash
cd server
npm install
npm run dev
```
*The API server will start on `http://localhost:5000`.*

**In Terminal 2 (Frontend Client):**
```bash
cd client
npm install
npm run dev
```
*The Vite dev server will open at `http://localhost:5173`.*

---

## 🔥 Core Features End-to-End

### 1. User Preferences Form (Multi-Step & Animated)
- **4-Step Wizard:** Captures Route & Destination, Duration & Dates, Travelers & Pace, and Budget & Vibe.
- **Dynamic Chips & Sliders:** Multi-select interest chips (Adventure, Culture, Food, Nightlife, Offbeat, etc.) with custom icon badges.
- **Auto-Suggest Mode:** If the destination is left blank, the AI will inspect the user's budget and interests to recommend 3 dream destinations.

### 2. Destination Suggestions with Multi-Level Fallback Images
- **3 AI-Curated Cards:** Displays destination name, country, why-it-fits-you 1-liner, best season, and estimated daily run-rate.
- **SmartImage Component:** Uses Unsplash photography queries with multi-level fallbacks to curated high-res photos and scenic gradients so broken images never appear.
- **Instant Selection:** Clicking any card immediately generates the full itinerary for that destination.

### 3. Day-wise Itinerary & Local Culinary Discoveries
- **Vertical Timeline Accordion:** Clean day tabs (`All Days`, `Day 1`, `Day 2`...) with animated expand/collapse.
- **Time-Blocked Schedule:** Morning, Afternoon, and Evening activities with icon badges, durations, and estimated costs.
- **Local Food Recommendations:** Dedicated highlighted culinary discovery box for every single day featuring authentic dishes and dining vibes.

### 4. Interactive Budget Estimate (Recharts Pie & Bar Charts)
- **Interactive Visualizations:** Toggle seamlessly between Pie Chart and Bar Chart views.
- **Complete Breakdown:** Tracks Accommodation, Food, Transport/Local, Activities/Entry Fees, and Shopping/Misc.
- **Scaled Financial Modeling:** Calculates per-person rates vs. total group trip costs scaled directly to traveler count and duration.

### 5. Smart Packing Checklist
- **5 Grouped Categories:** Clothing, Documents, Electronics, Health/Toiletries, and Destination-Specific gear.
- **Progress Indicator:** Live visual progress bar (`e.g., 18/24 items packed (75%)`) with automatic state persistence (`localStorage`) across reloads.
- **Quick Controls:** Check/Uncheck entire categories with one click or reset the list.

- **Copy Itinerary:** One-click formatted clipboard export with toast notifications.

### 7. Flight/Train PNR & Boarding Pass Lookup (Simulated)
- **Check Your Seat Card:** Input any 6–10 character alphanumeric PNR code and toggle between Flight ✈️ or Train 🚆 modes.
- **Deterministic Simulation (`/api/pnr`):** Uses string-to-integer hashing (not random) so entering the same PNR always returns the exact same airline/train, seat number, boarding gate, and departure details.
- **Interactive Ticket Stub:** Boarding pass reveals with Framer Motion animations, perforated stub styling, and an honest **"Demo Mode — Simulated for showcase purposes"** badge.

### 8. Budget-Matched Hotel Recommendations
- **Curated Accommodation Tiering:** AI generates exactly 4 stay recommendations per destination (Budget Hotel, Mid-range Hotel, Boutique Stay, Luxury Resort, or Hostel) matched to your selected budget level.
- **Best Match Ribbon:** Highlights the ideal stay aligned with your budget preferences, complete with nightly rates, star ratings, amenity chips, and a one-line recommendation reason.
- **Summary & PDF Integration:** Included seamlessly in the master trip summary dossier and the downloadable PDF brochure.

---

## 🤖 AI Provider Abstraction (`server/services/aiProvider.js`)

Our modular provider engine allows dropping in any API key without modifying code paths:
1. **Google Gemini (`@google/genai` + REST fallback):** Default high-performance model (`gemini-2.5-flash`). Includes automatic fallback to REST so version differences never break generation.
2. **OpenAI (`openai` SDK):** Supports `gpt-4o-mini` with strict `json_object` response format.
3. **Anthropic Claude (`@anthropic-ai/sdk`):** Supports `claude-3-5-sonnet-20241022` with structured system prompting.
4. **Self-Healing Parsing & Retry:** Automatically cleans markdown fences and retries generation once with a strict reminder if AI outputs non-JSON prose.

---

## 🎨 Design System & Aesthetics
- **Vibe:** Modern luxury travel-tech aesthetic with deep teal/indigo primary (`#0F766E`) and warm coral/sunset accents (`#FB7185`).
- **Typography:** Google Fonts pairing of **Poppins** / **Sora** display headings and **Inter** body copy.
- **Glassmorphism & Motion:** Soft backdrop blur cards, hover lifts, staggered card animations, and a custom plane trajectory loading animation with rotating fun facts.

---

*Built with ❤️ for Prompt Wars – Hack to Skill x Marwadi University*
