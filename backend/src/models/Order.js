const { Schema, model } = require('mongoose');

const OrderSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  items: [
    {
      product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
      },
      colorHex: String,
      colorName: String,
      size: Number, // volume in liters
      quantity: {
        type: Number,
        required: true,
      },
      finish: String,
      unitPrice: Number,
      total: Number,
    },
  ],
  shippingAddress: {
    label: String,
    addressLine1: String,
    addressLine2: String,
    city: String,
    state: String,
    pincode: String,
    country: String,
    phone: String,
  },
  subtotal: Number,
  tax: Number,
  shippingCost: Number,
  total: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
    index: true,
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'cod'], // cod = cash on delivery
    default: 'stripe',
  },
  paymentIntentId: String,
  paymentStatus: {
    type: String,
    enum: ['pending', 'succeeded', 'failed'],
    default: 'pending',
  },
  trackingNumber: String,
  notes: String,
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

module.exports = model('Order', OrderSchema);
