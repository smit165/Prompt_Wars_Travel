import OpenAI from 'openai';
import { GoogleGenAI } from '@google/genai';
import Anthropic from '@anthropic-ai/sdk';
import axios from 'axios';

/**
 * Helper to extract clean JSON string from potential markdown code fences or conversational filler
 */
function cleanJsonOutput(text) {
  if (!text) return '';
  let cleaned = text.trim();
  
  // Remove markdown code fences if present
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '');
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.replace(/\s*```$/, '');
  }
  
  // Find the first '{' and last '}'
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }
  
  return cleaned;
}

/**
 * Builds the comprehensive prompt instructions for generating travel itineraries and suggestions
 */
function buildPrompts(payload, isRetry = false) {
  const {
    homeCity = 'Anywhere',
    destination = '',
    selectedDestination = '',
    duration = 3,
    startDate = '',
    endDate = '',
    travelersCount = 1,
    travelerType = 'solo',
    budgetLevel = 'Mid-range',
    budgetAmount = '',
    interests = [],
    travelPace = 'Balanced'
  } = payload;

  const targetDestination = selectedDestination || destination;
  const isSuggestionMode = !targetDestination || targetDestination.trim() === '';

  const systemPrompt = `You are TripCraft AI, a world-class senior travel concierge and AI trip planner.
Your job is to generate highly accurate, personalized, and beautifully detailed travel itineraries, budget breakdowns, destination suggestions, and packing lists.

CRITICAL REQUIREMENT: You MUST respond ONLY with valid, strict JSON matching the exact schema below. Do NOT include markdown code blocks, explanation text, or prose outside the JSON object.

JSON SCHEMA REQUIREMENT:
{
  "destinationSuggestions": [
    {
      "name": "City/Region Name",
      "country": "Country Name",
      "reason": "1-liner explaining why this fits the user's preferences perfectly",
      "bestSeason": "Best months/season to visit",
      "dailyBudgetRange": "$100 - $180 / day or ₹4,000 - ₹7,500 / day"
    }
  ],
  "destination": {
    "name": "Chosen or Top Destination City/Region",
    "country": "Country Name",
    "summary": "Rich, inspiring 2-sentence summary of the destination vibe and cultural charm."
  },
  "itinerary": [
    {
      "day": 1,
      "title": "Day Theme/Title (e.g., Historic Wonders & Hidden Alleys)",
      "activities": [
        {
          "timeOfDay": "Morning",
          "activity": "Activity Title",
          "description": "2-3 sentences describing what to do, insider tips, and highlights.",
          "duration": "2.5 hours",
          "estCost": 1500
        },
        {
          "timeOfDay": "Afternoon",
          "activity": "Activity Title",
          "description": "2-3 sentences describing what to do, insider tips, and highlights.",
          "duration": "3 hours",
          "estCost": 2500
        },
        {
          "timeOfDay": "Evening",
          "activity": "Activity Title",
          "description": "2-3 sentences describing what to do, insider tips, and highlights.",
          "duration": "2 hours",
          "estCost": 3000
        }
      ],
      "foodRecommendation": "Detailed local food/restaurant recommendation for the day (must include dish names and dining vibe)."
    }
  ],
  "budget": {
    "currency": "INR",
    "perPerson": true,
    "breakdown": {
      "accommodation": 15000,
      "food": 8000,
      "transport": 5000,
      "activities": 6000,
      "misc": 3000
    },
    "totalEstimate": 37000
  },
  "hotelRecommendations": [
    {
      "name": "Hotel Name",
      "type": "Budget Hotel | Mid-range Hotel | Boutique Stay | Luxury Resort | Hostel",
      "pricePerNight": 4500,
      "currency": "INR",
      "rating": 4.5,
      "locationArea": "Area/Neighborhood Name",
      "whyRecommended": "1-liner explaining why this fits the user's budget and vibe perfectly",
      "amenities": ["WiFi", "Breakfast Included", "Pool"]
    }
  ],
  "packingChecklist": {
    "clothing": ["Comfortable walking shoes", "Light breathable cotton shirts", "Evening casual jacket"],
    "documents": ["Passport with 6 months validity", "Travel insurance printout", "Digital hotel vouchers"],
    "electronics": ["Universal power adapter", "Power bank (20000mAh)", "Noise-cancelling headphones"],
    "healthAndToiletries": ["Sunscreen SPF 50", "Personal first-aid kit", "Rehydration salts"],
    "destinationSpecific": ["Local SIM card or eSIM", "Comfortable daypack for excursions"]
  }
}

RULES AND GUIDELINES:
1. CURRENCY: If the user specified INR budget or if traveling from/within India, use "INR" and realistic numbers in ₹. Otherwise use "USD" ($) or appropriate currency.
2. DURATION: Generate exactly ${duration || 3} days in the "itinerary" array. Each day must have at least 3 activities (Morning, Afternoon, Evening) and at least 1 foodRecommendation.
3. BUDGET BREAKDOWN: Ensure all numbers in budget.breakdown sum exactly to budget.totalEstimate. Make sure estCost values across activities align realistically with the overall budget level (${budgetLevel}).
4. DESTINATION SUGGESTIONS: Always provide exactly 3 tailored destination suggestions in destinationSuggestions. If the user provided a destination (${targetDestination || 'none specified'}), the suggestions can be alternative or complimentary destinations nearby, while destination and itinerary MUST be for the chosen destination (${targetDestination}). If no destination was specified, make the top suggestion the main "destination" and generate the itinerary for that top suggestion.
5. PACKING LIST: Ensure each category in packingChecklist has 4-7 specific items relevant to the weather, dates (${startDate || 'flexible'} to ${endDate || 'flexible'}), and planned activities.
6. HOTEL RECOMMENDATIONS: Generate exactly 4 hotel options in hotelRecommendations per destination, carefully matched to the user's selected budget level (${budgetLevel}). If user picked "Budget", prioritize lower pricePerNight options; if "Luxury", lean toward resorts and high ratings.
${isRetry ? '\nSTRICT REMINDER: Your previous response could not be parsed as JSON. Return ONLY valid, well-formed JSON without ANY surrounding text, notes, or backticks!' : ''}`;

  const userPrompt = `Generate a comprehensive travel plan with these user preferences:
- Starting Location / Home City: ${homeCity}
- Target Destination: ${targetDestination || 'Not specified (Please suggest best options and build itinerary for #1 recommendation)'}
- Trip Duration: ${duration} days (${startDate ? `From ${startDate} to ${endDate}` : 'Dates flexible'})
- Travelers: ${travelersCount} person(s) (${travelerType})
- Budget Level: ${budgetLevel} ${budgetAmount ? `(Target Budget: ${budgetAmount})` : ''}
- Interests: ${interests.length > 0 ? interests.join(', ') : 'General sightseeing, culture, local food'}
- Travel Pace: ${travelPace}

Make the itinerary deeply immersive, practical, and culturally rich. Return strict JSON matching the required schema.`;

  return { systemPrompt, userPrompt };
}

/**
 * Main function to generate itinerary using the configured AI provider
 */
export async function generateItinerary(payload, isRetry = false) {
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase().trim();
  const apiKey = process.env.AI_API_KEY;

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error(`AI_API_KEY is not configured in .env for provider "${provider}". Please add your valid API key.`);
  }

  const { systemPrompt, userPrompt } = buildPrompts(payload, isRetry);

  try {
    let rawResponseText = '';

    if (provider === 'openai') {
      // 1. OPENAI CODE PATH
      const openai = new OpenAI({ apiKey });
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7
      });
      rawResponseText = response.choices[0]?.message?.content || '';

    } else if (provider === 'gemini') {
      // 2. GOOGLE GEMINI CODE PATH
      // Try models in order of capability and environment support
      const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest', 'gemini-1.5-flash'];
      let success = false;
      let lastErrMessage = '';

      for (const modelName of candidateModels) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: modelName,
            contents: [systemPrompt + '\n\n' + userPrompt],
            config: {
              responseMimeType: 'application/json',
              temperature: 0.7
            }
          });
          rawResponseText = response.text || '';
          success = true;
          break;
        } catch (sdkError) {
          try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
            const restResponse = await axios.post(url, {
              contents: [
                {
                  parts: [{ text: systemPrompt + '\n\n' + userPrompt }]
                }
              ],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.7
              }
            }, {
              headers: { 'Content-Type': 'application/json' }
            });
            rawResponseText = restResponse.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            success = true;
            break;
          } catch (restError) {
            lastErrMessage = restError.response?.data?.error?.message || restError.message || sdkError.message;
            // If API key is invalid or quota exceeded, do not keep looping models
            if (lastErrMessage.includes('API key not valid') || lastErrMessage.includes('INVALID_ARGUMENT') || restError.response?.status === 403 || restError.response?.status === 401) {
              if (lastErrMessage.includes('is not found')) {
                continue; // Model not found, try next candidate
              }
              throw new Error(`Gemini API Error: ${lastErrMessage}`);
            }
          }
        }
      }

      if (!success) {
        throw new Error(`Gemini API Error across all candidate models: ${lastErrMessage}`);
      }

    } else if (provider === 'claude') {
      // 3. ANTHROPIC CLAUDE CODE PATH
      const anthropic = new Anthropic({ apiKey });
      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4096,
        system: systemPrompt,
        messages: [
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7
      });
      rawResponseText = response.content?.[0]?.text || '';

    } else {
      throw new Error(`Unsupported AI_PROVIDER: "${provider}". Please set AI_PROVIDER to "openai", "gemini", or "claude".`);
    }

    const cleanedText = cleanJsonOutput(rawResponseText);
    const parsedData = JSON.parse(cleanedText);

    // Basic structural validation
    if (!parsedData.itinerary || !Array.isArray(parsedData.itinerary) || !parsedData.budget || !parsedData.packingChecklist) {
      throw new Error('AI returned JSON missing essential schema sections (itinerary, budget, or packingChecklist).');
    }

    if (!parsedData.hotelRecommendations || !Array.isArray(parsedData.hotelRecommendations)) {
      parsedData.hotelRecommendations = [];
    }

    return parsedData;

  } catch (err) {
    const detailedMsg = err.response?.data?.error?.message || err.message;
    console.error(`AI call/parsing failed (isRetry=${isRetry}):`, detailedMsg);

    // If this wasn't a retry, retry once with stricter reminder
    if (!isRetry) {
      console.log('Retrying AI generation once with strict JSON prompt reminder...');
      return await generateItinerary(payload, true);
    }

    throw new Error(`Failed to generate valid trip itinerary from ${provider.toUpperCase()}: ${detailedMsg}`);
  }
}
