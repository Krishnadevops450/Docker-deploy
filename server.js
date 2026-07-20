const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint to process hotel bookings
app.post('/api/book', (req, res) => {
  const { guestName, roomType, nights } = req.body;
  if (!guestName || !roomType || !nights) {
    return res.status(400).json({ success: false, message: 'Missing booking details!' });
  }

  const bookingId = 'BK-' + Math.floor(100000 + Math.random() * 900000);
  console.log(`[BOOKING SUCCESS] ID: ${bookingId} | Guest: ${guestName}`);

  res.json({
    success: true,
    bookingId,
    message: `Thank you ${guestName}! Reserved a ${roomType} room for ${nights} night(s).`
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Hotel Booking App is running on port ${PORT}`);
});
