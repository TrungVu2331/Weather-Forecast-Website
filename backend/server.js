require('dotenv').config();

const express = require('express');
const path = require('path');
const { createClient } = require('redis');
const weatherRoutes = require('./routes/weather');

const app = express();
const PORT = 3000;

/* Redis */
const redisClient = createClient({
  url: process.env.REDIS_URL
});

redisClient.connect()
  .then(() => console.log('✅ Redis connected'))
  .catch(console.error);

app.set('redisClient', redisClient);

/* Serve frontend */
app.use(express.static(path.join(__dirname, '../frontend')));

/* API */
app.use('/weather', weatherRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
