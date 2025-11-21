const express = require('express');
const Color = require('../models/Color');

const router = express.Router();

// Get colors with search and pagination
router.get('/', async (req, res) => {
  try {
    const { family, search, page = 1, limit = 50, sort = '-popularity' } = req.query;

    const filter = {};
    if (family) filter.family = family;
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const colors = await Color.find(filter).sort(sort).skip(skip).limit(parseInt(limit));

    const total = await Color.countDocuments(filter);

    res.json({
      colors,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch colors', error: error.message });
  }
});

// Get color families
router.get('/families', async (req, res) => {
  try {
    const families = await Color.distinct('family');
    res.json({ families });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch families', error: error.message });
  }
});

// Get color by ID with shades
router.get('/:id', async (req, res) => {
  try {
    const color = await Color.findById(req.params.id);

    if (!color) {
      return res.status(404).json({ message: 'Color not found' });
    }

    res.json(color);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch color', error: error.message });
  }
});

// Get random colors
router.get('/random/pick', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const colors = await Color.aggregate([{ $sample: { size: limit } }]);
    res.json({ colors });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch random colors', error: error.message });
  }
});

module.exports = router;
