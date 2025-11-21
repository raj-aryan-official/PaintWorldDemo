require('dotenv').config();
const mongoose = require('mongoose');
const Color = require('../models/Color');
const connectDB = require('../config/db');

// Color families
const families = [
  { name: 'Red', baseHues: [0, 15, 30] },
  { name: 'Orange', baseHues: [30, 45, 60] },
  { name: 'Yellow', baseHues: [45, 60, 75] },
  { name: 'Green', baseHues: [90, 120, 150] },
  { name: 'Cyan', baseHues: [150, 180, 210] },
  { name: 'Teal', baseHues: [180, 210, 240] },
  { name: 'Blue', baseHues: [210, 240, 270] },
  { name: 'Indigo', baseHues: [240, 260, 280] },
  { name: 'Violet', baseHues: [260, 290, 320] },
  { name: 'Pink', baseHues: [320, 340, 360] },
  { name: 'Brown', baseHues: [20, 40, 60] },
  { name: 'Gray', baseHues: [0, 0, 0] },
];

// Adjectives for naming
const adjectives = [
  'Soft',
  'Deep',
  'Light',
  'Vivid',
  'Muted',
  'Warm',
  'Cool',
  'Bright',
  'Dark',
  'Pale',
  'Rich',
  'Dusty',
  'Sage',
  'Charcoal',
  'Coral',
  'Blush',
  'Navy',
  'Teal',
  'Slate',
  'Cream',
];

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;

  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };

  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function generateColorName(family, index) {
  const adjIndex = index % adjectives.length;
  const weightLevel = Math.floor(index / adjectives.length);
  return `${adjectives[adjIndex]} ${family}${weightLevel > 0 ? ` ${(weightLevel + 1) * 100}` : ''}`;
}

async function seedColors() {
  try {
    console.log('🎨 Starting color seed...');
    console.log(`Connecting to MongoDB at: ${process.env.MONGODB_URI || 'mongodb://localhost:27017/paintcommerce'}`);
    await connectDB();

    // Check if colors already exist
    const existingCount = await Color.countDocuments();
    if (existingCount > 0) {
      console.log(`⚠️  ${existingCount} colors already exist. Clearing...`);
      await Color.deleteMany({});
    }

    let colorCount = 0;
    const colors = [];

    for (const family of families) {
      console.log(`🎯 Generating colors for ${family.name}...`);

      const baseHues = family.baseHues;

      // Generate shades for each base hue
      for (let hueIndex = 0; hueIndex < baseHues.length; hueIndex++) {
        const baseHue = baseHues[hueIndex];

        // Vary lightness and saturation
        for (let lightness = 10; lightness <= 90; lightness += 5) {
          for (let saturation = 20; saturation <= 100; saturation += 20) {
            const hex = hslToHex(baseHue, saturation, lightness);

            // Skip duplicates
            if (colors.some((c) => c.hex === hex)) {
              continue;
            }

            const colorName = generateColorName(family.name, colorCount % adjectives.length);

            colors.push({
              name: `${colorName} ${colorCount}`,
              hex: hex,
              family: family.name,
              hue: baseHue,
              saturation: saturation,
              lightness: lightness,
              tags: [family.name.toLowerCase(), `weight-${lightness}`, `saturation-${saturation}`],
              popularity: Math.floor(Math.random() * 100),
            });

            colorCount++;

            // Batch insert every 500 colors
            if (colors.length >= 500) {
              await Color.insertMany(colors);
              console.log(`  ✅ Inserted ${colors.length} colors (total: ${colorCount})`);
              colors.length = 0; // Reset array
            }
          }
        }
      }
    }

    // Insert remaining colors
    if (colors.length > 0) {
      await Color.insertMany(colors);
      console.log(`  ✅ Inserted ${colors.length} colors (total: ${colorCount})`);
    }

    console.log(`\n🎨 Color seed complete! Total colors generated: ${colorCount}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding colors:', error);
    process.exit(1);
  }
}

seedColors();
