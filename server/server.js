require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, isDbConnected } = require('./config/db');

// Route handlers
const healthRoutes = require('./routes/health');
const doctorRoutes = require('./routes/doctors');
const appointmentRoutes = require('./routes/appointments');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Middleware configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin) return callback(null, true);
      // Allow localhost on any port for smooth development
      if (/^http:\/\/localhost:\d+$/.test(origin) || origin === CLIENT_URL) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive for development & evaluation
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Request logging in development
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
    next();
  });
}

// Root Route
app.get('/', (req, res) => {
  res.json({
    name: 'MediBook – Online Doctor Appointment Booking System API',
    version: '1.0.0',
    status: 'online',
    database: isDbConnected() ? 'connected' : 'disconnected',
    endpoints: {
      health: 'GET /api/health',
      doctors: 'GET /api/doctors',
      doctorById: 'GET /api/doctors/:id',
      bookAppointment: 'POST /api/appointments',
      lookupAppointment: 'POST /api/appointments/lookup',
      cancelAppointment: 'POST /api/appointments/cancel',
      contactUs: 'POST /api/contact',
    },
    documentation: 'See README.md for complete API documentation and setup instructions.',
  });
});

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/contact', contactRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Cannot ${req.method} ${req.path}`,
    message: 'The requested API endpoint was not found.',
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Application Error:', err);
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    error: err.message || 'An internal server error occurred.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Initialize Server & Database
// IMPORTANT: Server starts ONLY after MongoDB connects successfully
const startServer = async () => {
  try {
    const conn = await connectDB();
    console.log(`\n=================================================`);
    console.log(`🎉 CONFIRMED: MongoDB Connected Successfully!`);
    console.log(`📁 Cluster: ${conn.connection.host}`);
    console.log(`🗄️ Database: ${conn.connection.name}`);
    console.log(`=================================================`);

    app.listen(PORT, () => {
      console.log(`🏥 MediBook Express Server running on http://localhost:${PORT}`);
      console.log(`🌐 Client URL: ${CLIENT_URL}`);
      console.log(`🩺 Health API: http://localhost:${PORT}/api/health`);
      console.log(`💊 Doctors API: http://localhost:${PORT}/api/doctors`);
      console.log(`=================================================\n`);
    });
  } catch (error) {
    console.error('\n❌ CRITICAL: Failed to connect to MongoDB Atlas.');
    console.error(`Reason: ${error.message}`);
    console.error('The server cannot start without an active database connection.\n');
    process.exit(1);
  }
};

startServer();

module.exports = app;
