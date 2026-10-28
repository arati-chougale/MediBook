const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const sampleDoctors = require('../data/sampleDoctors');
const { isDbConnected } = require('../config/db');

// Helper to generate unique booking reference
const generateBookingReference = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'MB-';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// POST /api/appointments - Book a new appointment
router.post('/', async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
    } = req.body;

    // 1. Validate required fields
    if (!patientName || !patientName.trim()) {
      return res.status(400).json({ success: false, error: 'Patient name is required.' });
    }
    if (!patientEmail || !/^\S+@\S+\.\S+$/.test(patientEmail.trim())) {
      return res.status(400).json({ success: false, error: 'A valid patient email address is required.' });
    }
    if (!patientPhone || !/^[0-9+\s()-]{7,20}$/.test(patientPhone.trim())) {
      return res.status(400).json({ success: false, error: 'A valid contact phone number is required (7-20 digits).' });
    }
    if (!doctorId) {
      return res.status(400).json({ success: false, error: 'Doctor selection is required.' });
    }
    if (!appointmentDate) {
      return res.status(400).json({ success: false, error: 'Appointment date is required.' });
    }
    if (!appointmentTime || !appointmentTime.trim()) {
      return res.status(400).json({ success: false, error: 'Appointment time slot is required.' });
    }
    if (!reason || !reason.trim()) {
      return res.status(400).json({ success: false, error: 'Reason for visit is required.' });
    }

    // 2. Validate date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Validate format YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate)) {
      return res.status(400).json({ success: false, error: 'Invalid date format. Expected YYYY-MM-DD.' });
    }

    const [year, month, day] = appointmentDate.split('-').map(Number);
    const selectedDate = new Date(year, month - 1, day);
    selectedDate.setHours(0, 0, 0, 0);

    if (isNaN(selectedDate.getTime()) || selectedDate < today) {
      return res.status(400).json({
        success: false,
        error: 'Appointment date cannot be in the past. Please select today or a future date.',
      });
    }

    // 3. Check MongoDB connection state
    const dbActive = isDbConnected();
    if (!dbActive) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB database is not currently connected. Your appointment could not be saved to MongoDB. Please configure MONGODB_URI in server/.env and ensure MongoDB service is active.',
        dbConnected: false,
      });
    }

    // 4. Resolve Doctor info
    let doctorRecord = null;
    if (mongoose.Types.ObjectId.isValid(doctorId)) {
      doctorRecord = await Doctor.findById(doctorId);
    }

    if (!doctorRecord) {
      // Check if doctor can be found by matching sample doctor name
      const sampleDoc = sampleDoctors.find((d) => d._id === doctorId || d.id === doctorId);
      if (sampleDoc) {
        doctorRecord = await Doctor.findOne({ name: sampleDoc.name });
      }
    }

    let doctorName = 'Specialist Doctor';
    let doctorSpecialization = 'General Medicine';
    let consultationFee = 100;
    let resolvedDoctorId = null;

    if (doctorRecord) {
      doctorName = doctorRecord.name;
      doctorSpecialization = doctorRecord.specialization;
      consultationFee = doctorRecord.consultationFee;
      resolvedDoctorId = doctorRecord._id;
    } else {
      const sampleDoc = sampleDoctors.find((d) => d._id === doctorId);
      if (sampleDoc) {
        doctorName = sampleDoc.name;
        doctorSpecialization = sampleDoc.specialization;
        consultationFee = sampleDoc.consultationFee;
        resolvedDoctorId = new mongoose.Types.ObjectId(sampleDoc._id);
      } else {
        return res.status(404).json({ success: false, error: 'Selected doctor could not be found.' });
      }
    }

    // 5. Check for duplicate bookings (same doctor, same date, same time slot, not cancelled)
    const existingBooking = await Appointment.findOne({
      $or: [
        { doctor: resolvedDoctorId },
        { doctorName: doctorName },
      ],
      appointmentDate,
      appointmentTime: appointmentTime.trim(),
      status: { $ne: 'Cancelled' },
    });

    if (existingBooking) {
      const displayName = doctorName.startsWith('Dr.') ? doctorName : `Dr. ${doctorName}`;
      return res.status(409).json({
        success: false,
        error: `${displayName} already has an appointment booked for ${appointmentDate} at ${appointmentTime}. Please select another time slot or date.`,
      });
    }

    // 6. Generate unique booking reference
    let bookingReference = generateBookingReference();
    let collisionCheck = await Appointment.findOne({ bookingReference });
    while (collisionCheck) {
      bookingReference = generateBookingReference();
      collisionCheck = await Appointment.findOne({ bookingReference });
    }

    // 7. Save appointment to MongoDB
    const newAppointment = new Appointment({
      bookingReference,
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim().toLowerCase(),
      patientPhone: patientPhone.trim(),
      doctor: resolvedDoctorId,
      doctorName,
      doctorSpecialization,
      appointmentDate,
      appointmentTime: appointmentTime.trim(),
      reason: reason.trim(),
      status: 'Confirmed',
      consultationFee,
    });

    const savedAppointment = await newAppointment.save();

    return res.status(201).json({
      success: true,
      message: 'Appointment successfully booked and confirmed in MongoDB!',
      data: savedAppointment,
      dbConnected: true,
    });
  } catch (error) {
    console.error('Error booking appointment:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while booking the appointment.',
      details: error.message,
    });
  }
});

// POST /api/appointments/lookup - Retrieve patient's appointment securely by reference and email
router.post('/lookup', async (req, res) => {
  try {
    const { bookingReference, patientEmail } = req.body;

    if (!bookingReference || !bookingReference.trim()) {
      return res.status(400).json({ success: false, error: 'Booking reference is required.' });
    }
    if (!patientEmail || !patientEmail.trim()) {
      return res.status(400).json({ success: false, error: 'Patient email address is required.' });
    }

    const dbActive = isDbConnected();
    if (!dbActive) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB is disconnected. Cannot retrieve appointment records from database.',
        dbConnected: false,
      });
    }

    const appointment = await Appointment.findOne({
      bookingReference: bookingReference.trim().toUpperCase(),
      patientEmail: patientEmail.trim().toLowerCase(),
    }).populate('doctor', 'name specialization qualifications hospital image consultationFee');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        error: 'No appointment found matching this booking reference and email combination. Please verify your reference number and email address.',
      });
    }

    return res.json({
      success: true,
      data: appointment,
      dbConnected: true,
    });
  } catch (error) {
    console.error('Error looking up appointment:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to look up appointment details.',
      details: error.message,
    });
  }
});

// POST /api/appointments/cancel - Cancel appointment after verifying reference and email
router.post('/cancel', async (req, res) => {
  try {
    const { bookingReference, patientEmail, cancellationReason } = req.body;

    if (!bookingReference || !bookingReference.trim()) {
      return res.status(400).json({ success: false, error: 'Booking reference is required for cancellation.' });
    }
    if (!patientEmail || !patientEmail.trim()) {
      return res.status(400).json({ success: false, error: 'Patient email is required for verification.' });
    }

    const dbActive = isDbConnected();
    if (!dbActive) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB is disconnected. Cannot perform appointment cancellation without active database connection.',
        dbConnected: false,
      });
    }

    const appointment = await Appointment.findOne({
      bookingReference: bookingReference.trim().toUpperCase(),
      patientEmail: patientEmail.trim().toLowerCase(),
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found with the specified booking reference and email combination.',
      });
    }

    if (appointment.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        error: 'This appointment has already been cancelled.',
        data: appointment,
      });
    }

    appointment.status = 'Cancelled';
    appointment.cancellationReason = cancellationReason?.trim() || 'Cancelled by patient';
    const updatedAppointment = await appointment.save();

    return res.json({
      success: true,
      message: 'Appointment has been cancelled successfully.',
      data: updatedAppointment,
      dbConnected: true,
    });
  } catch (error) {
    console.error('Error cancelling appointment:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to cancel appointment.',
      details: error.message,
    });
  }
});

module.exports = router;

