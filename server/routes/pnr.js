import express from 'express';

const router = express.Router();

/**
 * Deterministic hash generator from string input
 */
function getHash(str) {
  let hash = 0;
  if (!str || str.length === 0) return 123456;
  const cleanStr = str.toUpperCase().trim();
  for (let i = 0; i < cleanStr.length; i++) {
    const char = cleanStr.charCodeAt(i);
    hash = (hash << 5) - hash + char * (i + 7);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

const AIRLINES = [
  { name: 'IndiGo', code: '6E', logo: '✈️' },
  { name: 'Air India', code: 'AI', logo: '🦚' },
  { name: 'Vistara', code: 'UK', logo: '⭐' },
  { name: 'SpiceJet', code: 'SG', logo: '🌶️' },
  { name: 'Akasa Air', code: 'QP', logo: '🦅' }
];

const TRAINS = [
  { name: 'Rajdhani Express', number: '12951', type: 'Superfast Premium' },
  { name: 'Vande Bharat Express', number: '22436', type: 'Semi-High Speed' },
  { name: 'Shatabdi Express', number: '12009', type: 'Intercity Executive' },
  { name: 'Garib Rath Express', number: '12216', type: 'AC 3-Tier Economy' },
  { name: 'Duronto Express', number: '12260', type: 'Non-stop Superfast' }
];

const SEAT_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const BERTH_TYPES = ['Lower Berth', 'Middle Berth', 'Upper Berth', 'Side Lower Berth', 'Side Upper Berth'];
const HOURS = ['06:30 AM', '08:45 AM', '11:15 AM', '02:20 PM', '05:40 PM', '08:15 PM'];

// GET /api/pnr/:pnrNumber?type=flight|train
router.get('/:pnrNumber', (req, res) => {
  try {
    const { pnrNumber } = req.params;
    const type = (req.query.type || 'flight').toLowerCase().trim();

    if (!pnrNumber || pnrNumber.trim().length < 5 || pnrNumber.trim().length > 12) {
      return res.status(400).json({
        success: false,
        error: 'Invalid PNR / Boarding Pass number. Please enter a 6–10 character alphanumeric code.'
      });
    }

    const cleanPnr = pnrNumber.toUpperCase().trim();
    const hash = getHash(cleanPnr);

    if (type === 'train') {
      const trainObj = TRAINS[hash % TRAINS.length];
      const coach = `B${(hash % 5) + 1}`;
      const seatNo = (hash % 72) + 1;
      const berthType = BERTH_TYPES[hash % BERTH_TYPES.length];
      const platform = `Platform ${(hash % 10) + 1}`;
      const departureTime = HOURS[hash % HOURS.length];

      return res.json({
        success: true,
        mode: 'train',
        pnr: cleanPnr,
        status: 'Confirmed ✅',
        details: {
          carrierName: `${trainObj.name} (${trainObj.number})`,
          serviceType: trainObj.type,
          coach: coach,
          seatNumber: `${coach}/${seatNo}`,
          berthType: berthType,
          platform: platform,
          boardingTime: departureTime,
          passengerName: 'Passenger',
          classType: '3A (AC 3 Tier)'
        }
      });
    } else {
      // Flight mode (default)
      const airlineObj = AIRLINES[hash % AIRLINES.length];
      const flightNumber = `${airlineObj.code}-${(hash % 900) + 100}`;
      const row = (hash % 30) + 1;
      const letter = SEAT_LETTERS[hash % SEAT_LETTERS.length];
      const gate = `Gate ${(hash % 22) + 1}`;
      const boardingTime = HOURS[hash % HOURS.length];

      return res.json({
        success: true,
        mode: 'flight',
        pnr: cleanPnr,
        status: 'Confirmed ✅',
        details: {
          carrierName: airlineObj.name,
          flightNumber: flightNumber,
          seatNumber: `${row}${letter}`,
          boardingGate: gate,
          boardingTime: boardingTime,
          classType: row <= 4 ? 'Business Class' : 'Economy Class',
          terminal: `Terminal ${(hash % 3) + 1}`
        }
      });
    }
  } catch (err) {
    console.error('PNR Lookup Error:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to process PNR verification.'
    });
  }
});

export default router;
