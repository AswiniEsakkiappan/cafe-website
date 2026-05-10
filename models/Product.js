const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  tag: String,
  rating: Number,
  reviewCount: Number,
  imageUrl: String,
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Product', productSchema);