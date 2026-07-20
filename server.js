const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock flight data
const flights = {
  'SP-101': { flight: 'SP-101', origin: 'London (LHR)', destination: 'New York (JFK)', status: 'On Time', gate: 'B22', departure: '14:30' },
  'SP-204': { flight: 'SP-204', origin: 'Tokyo (HND)', destination: 'Los Angeles (LAX)', status: 'Boarding', gate: 'A10', departure: '15:10' },
  'SP-509': { flight: 'SP-509', origin: 'Paris (CDG)', destination: 'Dubai (DXB)', status: 'Delayed', gate: 'C04', departure: '16:45' }
};

// API Endpoint to check flight status
app.get('/api/flight/:id', (req, res) => {
  const flightId = req.params.id.toUpperCase();
  const flightData = flights[flightId];

  if (!flightData) {
    return res.status(404).json({ success: false, message: `Flight ${flightId} not found.` });
  }

  console.log(`[FLIGHT SEARCH] Status requested for ${flightId}`);
  res.json({ success: true, data: flightData });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SkyPulse Flight Tracker running on port ${PORT}`);
});
