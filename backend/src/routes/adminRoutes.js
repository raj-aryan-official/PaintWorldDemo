const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Get all orders (admin)
router.get('/orders', authMiddleware, async (req, res) => {
  try {
    // In production, verify admin role
    const orders = await Order.find().populate('user').populate('items.product').sort('-createdAt');

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

// Update order status (admin)
router.put('/orders/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update order', error: error.message });
  }
});

// Get analytics
router.get('/analytics', authMiddleware, async (req, res) => {
  try {
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    const totalOrders = await Order.countDocuments({ status: 'delivered' });
    const totalCustomers = await Order.distinct('user');

    res.json({
      revenue: totalRevenue[0]?.total || 0,
      orders: totalOrders,
      customers: totalCustomers.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch analytics', error: error.message });
  }
});

module.exports = router;
