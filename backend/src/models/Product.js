const { Schema, model } = require('mongoose');

const ProductSchema = new Schema({
  title: {
    type: String,
    required: true,
    index: true,
  },
  brand: {
    type: String,
    required: true,
    index: true,
  },
  sku: {
    type: String,
    unique: true,
    required: true,
  },
  description: String,
  basePrice: {
    type: Number,
    required: true,
  },
  sizes: [
    {
      volume: Number, // in liters
      unit: { type: String, default: 'L' },
      multiplier: Number, // price multiplier
    },
  ],
  availableFinishes: [String], // matte, satin, glossy
  color: {
    type: Schema.Types.ObjectId,
    ref: 'Color',
  },
  images: [String], // URLs
  inventory: {
    type: Number,
    default: 0,
  },
  weightKg: Number,
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
  },
  categories: [
    {
      type: String,
      index: true,
    },
  ],
  tags: [String],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  reviews: [
    {
      user: { type: Schema.Types.ObjectId, ref: 'User' },
      text: String,
      rating: Number,
      createdAt: { type: Date, default: Date.now },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = model('Product', ProductSchema);
