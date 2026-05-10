const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productName: String,
  quantity: Number,
  price: Number
});

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  pickupTime: String,
  orderDate: { type: Date, default: Date.now },
  status: { type: String, default: 'PENDING' },
  items: [orderItemSchema],
  totalAmount: Number
});

module.exports = mongoose.model('Order', orderSchema);