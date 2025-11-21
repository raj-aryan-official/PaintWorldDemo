require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Color = require('../models/Color');
const connectDB = require('../config/db');

async function seedProducts() {
  try {
    await connectDB();

    console.log('🛒 Starting product seed...');

    // Get some random colors to assign to products
    const colors = await Color.find().limit(20);

    const products = [
      {
        title: 'Premium Acrylic Interior Paint',
        brand: 'PaintPro',
        sku: 'PAC-INT-001',
        description: 'High-quality acrylic paint for interior walls. Eco-friendly, low VOC.',
        basePrice: 35.99,
        sizes: [
          { volume: 1, unit: 'L', multiplier: 1 },
          { volume: 5, unit: 'L', multiplier: 4.5 },
          { volume: 20, unit: 'L', multiplier: 17 },
        ],
        availableFinishes: ['matte', 'satin', 'glossy'],
        color: colors[0]?._id,
        images: ['https://via.placeholder.com/300?text=Paint+1'],
        inventory: 100,
        categories: ['interior', 'acrylic'],
        tags: ['eco-friendly', 'indoor'],
      },
      {
        title: 'Exterior Weather-Resistant Paint',
        brand: 'StormShield',
        sku: 'SSP-EXT-001',
        description: 'Durable exterior paint that withstands harsh weather conditions.',
        basePrice: 49.99,
        sizes: [
          { volume: 1, unit: 'L', multiplier: 1 },
          { volume: 5, unit: 'L', multiplier: 4.5 },
          { volume: 20, unit: 'L', multiplier: 17 },
        ],
        availableFinishes: ['matte', 'satin'],
        color: colors[1]?._id,
        images: ['https://via.placeholder.com/300?text=Paint+2'],
        inventory: 75,
        categories: ['exterior', 'weather-resistant'],
        tags: ['durable', 'outdoor'],
      },
      {
        title: 'Professional Primer Paint',
        brand: 'ProBase',
        sku: 'PB-PRIM-001',
        description: 'Excellent primer for all surfaces. Quick-drying formula.',
        basePrice: 28.5,
        sizes: [
          { volume: 1, unit: 'L', multiplier: 1 },
          { volume: 5, unit: 'L', multiplier: 4.5 },
        ],
        availableFinishes: ['matte'],
        color: colors[2]?._id,
        images: ['https://via.placeholder.com/300?text=Primer'],
        inventory: 120,
        categories: ['primer', 'professional'],
        tags: ['primer', 'quick-drying'],
      },
      {
        title: 'Metallic Finish Paint',
        brand: 'GoldenTouch',
        sku: 'GT-METAL-001',
        description: 'Beautiful metallic finish for accent walls and decorative purposes.',
        basePrice: 59.99,
        sizes: [
          { volume: 0.5, unit: 'L', multiplier: 1 },
          { volume: 1, unit: 'L', multiplier: 1.8 },
        ],
        availableFinishes: ['metallic', 'glitter'],
        color: colors[3]?._id,
        images: ['https://via.placeholder.com/300?text=Metallic'],
        inventory: 45,
        categories: ['decorative', 'special-effects'],
        tags: ['metallic', 'accent'],
      },
    ];

    // Clear existing products
    await Product.deleteMany({});

    // Insert products
    const savedProducts = await Product.insertMany(products);
    console.log(`✅ Inserted ${savedProducts.length} products`);

    console.log('🛒 Product seed complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();
