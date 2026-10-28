const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');
const { isDbConnected } = require('../config/db');

// POST /api/contact - Submit contact us message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Your name is required.' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'A valid email address is required.' });
    }
    if (!subject || !subject.trim()) {
      return res.status(400).json({ success: false, error: 'Subject is required.' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Message content is required.' });
    }

    const dbActive = isDbConnected();
    if (!dbActive) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB is disconnected. Contact message cannot be saved without database connection. Please configure MONGODB_URI in server/.env.',
        dbConnected: false,
      });
    }

    const newMessage = new ContactMessage({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    const saved = await newMessage.save();

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received and saved to MediBook database.',
      data: {
        id: saved._id,
        name: saved.name,
        subject: saved.subject,
        createdAt: saved.createdAt,
      },
      dbConnected: true,
    });
  } catch (error) {
    console.error('Error saving contact message:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to submit contact message. Please try again.',
      details: error.message,
    });
  }
});

module.exports = router;

