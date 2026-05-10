const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');

router.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).send('Email required');
    const existing = await Subscriber.findOne({ email });
    if (existing) return res.status(200).send('Already subscribed!');
    const subscriber = new Subscriber({ email });
    await subscriber.save();
    res.send('Subscribed successfully!');
  } catch (err) {
    res.status(500).send('Subscription failed.');
  }
});

module.exports = router;