# 🚀 Quick Start Guide - PaintWorld

## Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- Stripe account

## ⚡ 5-Minute Setup

### 1. Backend Setup
```powershell
cd backend
npm install
# Edit .env with your MongoDB URI and Stripe keys
npm run dev
```

### 2. Frontend Setup (New Terminal)
```powershell
cd frontend
npm install
npm run dev
# Opens http://localhost:5174
```

### 3. Seed Database (New Terminal)
```powershell
cd backend
npm run seed:colors    # Generate 3000+ colors
npm run seed:products  # Add 4 sample products
```

## 📝 Environment Variables

**Backend .env**
```
MONGODB_URI=mongodb://localhost:27017/paintcommerce
JWT_SECRET=your_32_char_secret_key_here
JWT_REFRESH_SECRET=your_32_char_refresh_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
PORT=4000
NODE_ENV=development
```

**Frontend .env** (create if missing)
```
VITE_API_URL=http://localhost:4000
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key_here
```

## 🎯 What's Already Built

### Pages (8 Total)
✅ Home - Hero, features, featured products
✅ Color Universe - 3000+ colors with search/filter
✅ Product Catalog - Paint products with sorting
✅ Shopping Cart - Side drawer with management
✅ Checkout - Stripe payment form
✅ Order History - Tracking and timeline
✅ Account - Profile, addresses, settings
✅ Navigation - Header with search

### Components (15+ Total)
✅ ColorCard - Individual color tile
✅ Navigation - Sticky header with dropdown
✅ CartDrawer - Side cart panel
✅ Toast - Notifications (success/error/warning/info)
✅ LoadingSkeleton - Shimmer loading states

### Styling
✅ Design System - Color variables, typography, spacing
✅ Responsive Design - Mobile, tablet, desktop layouts
✅ 13 CSS Files - One per major component
✅ 5000+ Lines of CSS - Professional styling

### Backend (23 Endpoints)
✅ Auth (6) - Register, login, refresh, logout
✅ Colors (6) - List, search, filter, details
✅ Products (5) - CRUD operations
✅ Orders (4) - Create, list, get, update status
✅ Checkout (2) - Stripe payment, webhooks

### Database
✅ User Model - Auth and profile
✅ Color Model - 3000+ colors
✅ Product Model - Paint products
✅ Order Model - Order management
✅ DesignPack Model - Color collections

## 🧪 Test the App

1. **Open** http://localhost:5174
2. **Click** "Explore Colors"
3. **Search** for a color (e.g., "red")
4. **Filter** by family
5. **Click** cart icon
6. **Go to** Profile page

## ⚠️ Important Notes

- **Database**: Ensure MongoDB is running locally or use Atlas URI
- **Stripe**: Use test keys from https://dashboard.stripe.com/test/keys
- **Passwords**: Currently using PBKDF2 (not bcrypt) due to Windows ARM64 compatibility
- **Port**: Frontend automatically tries 5174 if 5173 is in use
- **Hot Reload**: Frontend has hot module replacement (HMR)

## 📱 Browser Testing

Open DevTools (F12) and test:
- Desktop: 1920x1080
- Tablet: 768x1024
- Mobile: 375x812

All pages are fully responsive!

## 🐛 Troubleshooting

**Port Already in Use**
```powershell
# Kill process on port 4000
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Try local: `mongodb://localhost:27017/paintcommerce`

**Stripe Key Error**
- Verify keys in .env (sk_test_... and pk_test_...)
- Don't use production keys in development

**npm install Issues**
```powershell
# Clear cache
npm cache clean --force

# Reinstall
rm node_modules package-lock.json
npm install
```

## 📚 File Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── models/ (5 files)
│   │   ├── routes/ (6 files)
│   │   ├── config/
│   │   ├── utils/
│   │   ├── middleware/
│   │   └── jobs/
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/ (8 files)
│   │   ├── components/ (15+ files)
│   │   ├── styles/ (13 CSS files)
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
│
├── README.md
├── FEATURES.md
└── QUICKSTART.md (this file)
```

## 🎯 Next Development Steps

1. **Test Color Search**
   - Type in search box
   - Filter by color family
   - Copy hex values

2. **Test Product Catalog**
   - Sort by price/rating
   - Filter by brand
   - Add to cart

3. **Test Checkout** (when backend API is connected)
   - Add items to cart
   - Go to checkout
   - Enter test card: 4242 4242 4242 4242

4. **Test Orders**
   - View order history
   - Check order timeline
   - See order details

## 💡 Pro Tips

- Use React DevTools for component inspection
- Use Redux DevTools if Redux is added
- Stripe test mode cards:
  - Success: 4242 4242 4242 4242
  - Decline: 4000 0000 0000 0002
  - 3D Secure: 4000 0025 0000 3155

## 📞 Support

For issues:
1. Check FEATURES.md for detailed documentation
2. Check backend logs in terminal
3. Check browser console (F12 → Console)
4. Check network tab for API calls

## ✅ Checklist Before Production

- [ ] Update .env with production keys
- [ ] Set NODE_ENV=production
- [ ] Run `npm run build` (frontend)
- [ ] Set up MongoDB Atlas (production)
- [ ] Enable Stripe production keys
- [ ] Add HTTPS/SSL
- [ ] Set up CI/CD pipeline
- [ ] Configure deployment (AWS/Heroku)
- [ ] Add monitoring (Sentry)
- [ ] Add analytics (Google Analytics)

---

**Happy Coding! 🎨**
