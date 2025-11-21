const { Schema, model } = require('mongoose');

const ColorSchema = new Schema({
  name: {
    type: String,
    required: true,
    index: true,
  },
  hex: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    match: /^#?[0-9A-F]{6}$/i,
  },
  family: {
    type: String,
    required: true,
    index: true,
    enum: [
      'Red',
      'Orange',
      'Yellow',
      'Green',
      'Cyan',
      'Teal',
      'Blue',
      'Indigo',
      'Violet',
      'Pink',
      'Brown',
      'Gray',
    ],
  },
  lightness: Number, // 0-100, for HSL
  saturation: Number, // 0-100, for HSL
  hue: Number, // 0-360, for HSL
  shades: [
    {
      hex: String,
      weight: Number, // lightness level
    },
  ],
  tags: [String],
  popularity: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Text index for search
ColorSchema.index({ name: 'text', tags: 'text' });

module.exports = model('Color', ColorSchema);
