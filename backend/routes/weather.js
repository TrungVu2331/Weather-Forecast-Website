const axios = require('axios');
const express = require('express');
const router = express.Router();
const db = require('../db');

/**
 * GET /weather/forecast?city=Hanoi
 */
router.get('/forecast', async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) {
      return res.status(400).json({ error: 'Thiếu tên thành phố' });
    }

    /* 1️⃣ GỌI API THỜI TIẾT */
    const response = await axios.get(
      'https://api.weatherapi.com/v1/current.json',
      {
        params: {
          key: process.env.WEATHER_API_KEY,
          q: city,
          aqi: 'yes'
        }
      }
    );

    const data = response.data;

    const cityName = data.location.name;
    const temp = data.current.temp_c;
    const humidity = data.current.humidity;
    const description = data.current.condition.text;

    /* 2️⃣ LƯU VÀO MYSQL */
    const sql = `
      INSERT INTO weather (city, temperature, humidity, description)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      sql,
      [cityName, temp, humidity, description],
      (err) => {
        if (err) {
          console.error('❌ Insert MySQL error:', err);
        } else {
          console.log(`✅ Saved weather for ${cityName}`);
        }
      }
    );

    /* 3️⃣ TRẢ DATA VỀ FRONTEND */
    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
