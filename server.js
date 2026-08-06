const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public')); // যেখানে index.html ফাইলটি থাকবে

// লোকেশন রিসিভ করার এন্ডপয়েন্ট
app.post('/save-location', (req, res) => {
    const { latitude, longitude } = req.body;
    
    // কনসোলে প্রিন্ট করা
    console.log(`Received Location -> Latitude: ${latitude}, Longitude: ${longitude}`);
    
    // গুগল ম্যাপস লিঙ্ক তৈরি (যা দিয়ে ম্যাপে লোকেশন দেখা যাবে)
    const googleMapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
    console.log(`Google Maps Link: ${googleMapsUrl}`);

    res.json({ status: 'success', message: 'Data saved' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);

    const express = require('express');
const path = require('path');

const app = express();

// public folder serve করবে
app.use(express.static(path.join(__dirname, 'public')));

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
});