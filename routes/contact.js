const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = new ContactMessage({ name, email, message });
    await contact.save();
    res.status(201).send('Message sent! We’ll get back soon.');
  } catch (err) {
    res.status(500).send('Error saving message.');
  }
});

module.exports = router;