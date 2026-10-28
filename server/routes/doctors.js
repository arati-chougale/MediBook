const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const sampleDoctors = require('../data/sampleDoctors');
const { isDbConnected } = require('../config/db');

// GET /api/doctors - Retrieve doctors with optional filters
router.get('/', async (req, res) => {
  try {
    const { search, specialty, featured, sort } = req.query;
    const dbActive = isDbConnected();

    if (dbActive) {
      // Query MongoDB
      const filter = {};

      if (specialty && specialty !== 'All') {
        filter.specialization = { $regex: new RegExp(`^${specialty.trim()}$`, 'i') };
      }

      if (featured === 'true') {
        filter.isFeatured = true;
      }

      if (search && search.trim() !== '') {
        const searchRegex = new RegExp(search.trim(), 'i');
        filter.$or = [
          { name: searchRegex },
          { specialization: searchRegex },
          { hospital: searchRegex },
          { location: searchRegex },
        ];
      }

      let query = Doctor.find(filter);

      if (sort === 'fee-low') query = query.sort({ consultationFee: 1 });
      else if (sort === 'fee-high') query = query.sort({ consultationFee: -1 });
      else if (sort === 'rating') query = query.sort({ rating: -1 });
      else if (sort === 'experience') query = query.sort({ experience: -1 });
      else query = query.sort({ rating: -1, experience: -1 });

      const doctors = await query.exec();

      // If database collection is empty, fall back to sampleDoctors for friendly onboarding
      if (doctors.length === 0 && !search && (!specialty || specialty === 'All')) {
        return res.json({
          success: true,
          count: sampleDoctors.length,
          data: sampleDoctors,
          source: 'sample_seed_preview',
          dbConnected: true,
          notice: 'No doctors found in MongoDB collection. Run "npm run seed" to populate sample doctors into your MongoDB database.',
        });
      }

      return res.json({
        success: true,
        count: doctors.length,
        data: doctors,
        source: 'mongodb',
        dbConnected: true,
      });
    }

    // Fallback when MongoDB is not connected
    let results = [...sampleDoctors];

    if (specialty && specialty !== 'All') {
      results = results.filter(
        (doc) => doc.specialization.toLowerCase() === specialty.toLowerCase()
      );
    }

    if (featured === 'true') {
      results = results.filter((doc) => doc.isFeatured);
    }

    if (search && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      results = results.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.specialization.toLowerCase().includes(q) ||
          (doc.hospital && doc.hospital.toLowerCase().includes(q)) ||
          (doc.location && doc.location.toLowerCase().includes(q))
      );
    }

    if (sort === 'fee-low') {
      results.sort((a, b) => a.consultationFee - b.consultationFee);
    } else if (sort === 'fee-high') {
      results.sort((a, b) => b.consultationFee - a.consultationFee);
    } else if (sort === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'experience') {
      results.sort((a, b) => b.experience - a.experience);
    } else {
      results.sort((a, b) => b.rating - a.rating);
    }

    return res.json({
      success: true,
      count: results.length,
      data: results,
      source: 'offline_sample_data',
      dbConnected: false,
      notice: 'MongoDB is currently disconnected. Serving sample doctor records for UI preview.',
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve doctors list',
      details: error.message,
    });
  }
});

// GET /api/doctors/:id - Retrieve single doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const dbActive = isDbConnected();

    if (dbActive) {
      const doctor = await Doctor.findById(id);
      if (doctor) {
        return res.json({
          success: true,
          data: doctor,
          source: 'mongodb',
          dbConnected: true,
        });
      }
    }

    // Check sampleDoctors fallback
    const sampleDoc = sampleDoctors.find((d) => d._id === id || d.id === id);
    if (sampleDoc) {
      return res.json({
        success: true,
        data: sampleDoc,
        source: 'sample_data',
        dbConnected: dbActive,
      });
    }

    return res.status(404).json({
      success: false,
      error: `Doctor not found with ID: ${id}`,
    });
  } catch (error) {
    console.error('Error fetching doctor details:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch doctor details',
      details: error.message,
    });
  }
});

module.exports = router;

