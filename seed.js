const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

// All prices are in Indian Rupees (₹)
// Conversion used: 1 USD ≈ ₹85 (you can adjust the rate)
const products = [
  { 
    name: "Morning Ritual Blend", 
    description: "Smooth, balanced, notes of milk chocolate and toasted nuts.", 
    price: 1360, // 16 USD → ₹1360
    tag: "HOUSE FAVORITE", 
    rating: 4.5, 
    reviewCount: 248, 
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "Ethiopia Yirgacheffe", 
    description: "Bright floral, lemon & jasmine. A light roast.", 
    price: 1615, // 19 USD → ₹1615
    tag: "SEASONAL PICK", 
    rating: 4.8, 
    reviewCount: 167, 
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "Night Shift Espresso", 
    description: "Rich, bold, dark chocolate and caramel notes.", 
    price: 1445, // 17 USD → ₹1445
    tag: "DARK & BOLD", 
    rating: 5.0, 
    reviewCount: 312, 
    imageUrl: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  // Additional coffees with INR prices
  { 
    name: "Monsoon Malabar", 
    description: "Earthy, full-bodied, spicy undertones. India's legendary monsoon coffee.", 
    price: 1700, 
    tag: "INDIA SPECIAL", 
    rating: 4.7, 
    reviewCount: 203, 
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "Vanilla Bourbon Infusion", 
    description: "Sweet vanilla, creamy caramel. An aromatic delight.", 
    price: 1530, 
    tag: "FLAVORED", 
    rating: 4.9, 
    reviewCount: 187, 
    imageUrl: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "Hazelnut Cream", 
    description: "Nutty, smooth, hint of roasted hazelnut.", 
    price: 1445, 
    tag: "SIGNATURE", 
    rating: 4.6, 
    reviewCount: 256, 
    imageUrl: "https://images.unsplash.com/photo-1517705008128-361805f42e86?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "French Roast", 
    description: "Smoky, intense, low acidity & velvety.", 
    price: 1530, 
    tag: "BOLD", 
    rating: 4.8, 
    reviewCount: 312, 
    imageUrl: "https://images.unsplash.com/photo-1517598029498-719c8a5b2541?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  },
  { 
    name: "Organic Decaf (Swiss Water)", 
    description: "Full flavour, no caffeine. Rich & smooth.", 
    price: 1360, 
    tag: "DECAF", 
    rating: 4.5, 
    reviewCount: 134, 
    imageUrl: "https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80", 
    active: true 
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`✅ ${products.length} products seeded with INR prices!`);
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seeding error:', err.message);
    process.exit(1);
  });