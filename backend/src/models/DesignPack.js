const { Schema, model } = require('mongoose');

const DesignPackSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    unique: true,
    required: true,
    index: true,
  },
  description: String,
  category: {
    type: String,
    enum: ['home-design', 'ui-pack', 'trend', 'seasonal', 'custom'],
    default: 'custom',
  },
  colors: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Color',
    },
  ],
  preview: [
    {
      hex: String,
    },
  ],
  tags: [String],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  thumbnail: String,
  views: {
    type: Number,
    default: 0,
  },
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

module.exports = model('DesignPack', DesignPackSchema);
