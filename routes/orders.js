const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/place', async (req, res) => {
  try {
    const { customerName, customerEmail, pickupTime, items } = req.body;
    let totalAmount = 0;
    items.forEach(item => { totalAmount += item.price * item.quantity; });
    const order = new Order({
      customerName,
      customerEmail,
      pickupTime,
      items,
      totalAmount
    });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully!', orderId: order._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;