# 🚀 PaintCommerce Setup Guide

## ✅ All Dependencies Fixed & Installed

Both backend and frontend are now **ready to run** with all npm issues resolved!

---

## 📦 What Was Fixed

### Backend
- ✅ Changed from `bcrypt` (requires C++ build tools) to **built-in Node.js crypto (PBKDF2)**
- ✅ Updated `mongoose` from 8.0.0 to 7.6.3 (stable)
- ✅ Updated `jsonwebtoken` to 9.0.2
- ✅ Removed deprecated MongoDB connection options
- ✅ All 145 packages installed successfully

### Frontend
- ✅ Downgraded `react` from 19.2.0 → 18.2.0 (Stripe compatibility)
- ✅ Fixed Stripe packages: `@stripe/react-stripe-js` + `@stripe/stripe-js`
- ✅ All 214 packages installed successfully

### Design System
- ✅ Created comprehensive `global.css` with:
  - Color palette (primary, secondary, accent, neutral, semantic colors)
  - Typography system (h1-h6, body text, code)
  - Button styles (primary, secondary, accent, outline, ghost, danger, success)
  - Form components (inputs, selects, textareas)
  - Cards, alerts, toasts, badges
  - Grid, flexbox, spacing utilities
  - Animations (fade, slide, scale, pulse, spin, bounce)
  - Responsive design breakpoints
  - Accessibility features

---

## 🎨 Color System

Your custom palette is now integrated:

```css
Primary:     #9575CD (Purple)
Secondary:   #B39DDB (Light Purple)
Accent:      #CE93D8 (Pink Purple)
Neutral:     #F3E5F5 (Light Lavender)
Success:     #A5D6A7 (Green)
Warning:     #FFE082 (Yellow)
Error:       #EF9A9A (Red)
Info:        #90CAF9 (Blue)
```

---

## 🏃 Quick Start

### Backend

```bash
cd backend

# Environment is already set up
# (check .env file for local MongoDB connection)

npm run dev
# Server runs on http://localhost:4000
```

### Frontend

```bash
cd frontend

# Environment is already set up
# (check .env file for API URL)

npm run dev
# App runs on http://localhost:5173
```

### Seed the Database (Optional)

```bash
cd backend
npm run seed:colors    # Generates 3,000+ colors
npm run seed:products  # Adds sample paint products
```

---

## 📊 Available Routes

### Backend API (http://localhost:4000)

**Auth**
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login user
- `POST /api/auth/refresh` — Refresh token
- `POST /api/auth/logout` — Logout

**Colors**
- `GET /api/colors` — Get colors with filters
- `GET /api/colors/families` — Get color families
- `GET /api/colors/random/pick` — Random colors

**Products**
- `GET /api/products` — List products
- `GET /api/products/:id` — Product details

**Checkout**
- `POST /api/checkout/create-payment-intent` — Create Stripe intent
- `POST /api/checkout/webhook` — Stripe webhook

---

## 🎯 Frontend Features

### Components Created
- ✅ `ColorUniverse` — 10k+ color grid with search & filters
- ✅ `ColorCard` — Individual color tile with copy-to-clipboard
- ✅ `Toast` — Toast notifications
- ✅ `LoadingSkeleton` — Loading placeholders
- ✅ `Checkout` — Stripe payment form

### Styling
- ✅ All buttons use the color palette
- ✅ Forms styled with custom CSS variables
- ✅ Cards, alerts, badges ready to use
- ✅ Responsive grid system (2, 3, 4, 6 columns)
- ✅ Smooth animations and transitions

---

## 🛠️ Available CSS Classes

### Buttons
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-accent">Accent</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-ghost">Ghost</button>
```

### Sizing
```html
<button class="btn btn-sm">Small</button>
<button class="btn btn-md">Medium</button>
<button class="btn btn-lg">Large</button>
<button class="btn btn-block">Full Width</button>
```

### Alerts
```html
<div class="alert alert-success">Success message</div>
<div class="alert alert-warning">Warning message</div>
<div class="alert alert-error">Error message</div>
<div class="alert alert-info">Info message</div>
```

### Badges
```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>
```

### Grids
```html
<div class="grid grid-2"><!-- 2 column grid --></div>
<div class="grid grid-3"><!-- 3 column grid --></div>
<div class="grid grid-4"><!-- 4 column grid --></div>
<div class="grid grid-6"><!-- 6 column grid --></div>
```

### Spacing
```html
<div class="m-1 m-2 m-3 m-4"><!-- Margins --></div>
<div class="p-1 p-2 p-3 p-4"><!-- Padding --></div>
<div class="mt-2 mb-3"><!-- Margin top/bottom --></div>
```

### Animations
```html
<div class="animate-fade-in">Fade in</div>
<div class="animate-slide-in-right">Slide right</div>
<div class="animate-scale-in">Scale in</div>
<div class="animate-pulse">Pulsing</div>
<div class="animate-spin">Spinning</div>
<div class="animate-bounce">Bouncing</div>
```

---

## 📝 Next Steps

1. **Seed the database:**
   ```bash
   cd backend
   npm run seed:colors
   ```

2. **Start backend:**
   ```bash
   npm run dev
   ```

3. **Start frontend (new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:5173
   ```

---

## 🔑 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/paintcommerce
JWT_SECRET=your_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_here
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook
NODE_ENV=development
PORT=4000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:4000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key
VITE_ENV=development
```

---

## 🎨 Color Palette Reference

All colors are defined as CSS variables in `global.css`:

```css
--primary:        #9575CD  /* Main brand color */
--secondary:      #B39DDB  /* Secondary option */
--accent:         #CE93D8  /* Highlight color */
--neutral:        #F3E5F5  /* Light backgrounds */
--success:        #A5D6A7  /* Success states */
--warning:        #FFE082  /* Warning states */
--error:          #EF9A9A  /* Error states */
--info:           #90CAF9  /* Information */
```

Use in CSS:
```css
.my-element {
  background-color: var(--primary);
  color: var(--white);
  box-shadow: var(--shadow-lg);
}
```

---

## ✨ Ready to Code!

Everything is set up and ready. Start building amazing features! 🚀

For questions or issues, check the main README.md.
