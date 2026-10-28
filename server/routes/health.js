const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { isDbConnected } = require('../config/db');

router.get('/', (req, res) => {
  const connected = isDbConnected();
  const dbStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.json({
    status: 'ok',
    service: 'MediBook API Server',
    database: {
      connected,
      state: dbStateMap[mongoose.connection.readyState] || 'unknown',
      host: connected ? mongoose.connection.host : null,
      name: connected ? mongoose.connection.name : null,
      message: connected
        ? 'MongoDB is connected and operational.'
        : 'MongoDB is disconnected. Please check MONGODB_URI in server/.env.',
    },
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;

