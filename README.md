# ShopKart Pro (Flipkart-like Web + Mobile Ecommerce)

This repository contains:

- `web/` → Responsive ecommerce web app (customer + seller dashboard).
- `mobile/` → Expo React Native mobile app for Android/iOS (user + seller modes).
- Shared backend approach using **Firebase Firestore**, so products added by sellers instantly appear to users.

## Features implemented

- Flipkart-style shopping UI with search and product cards.
- Cart + checkout flow for placing orders.
- Separate **Seller Dashboard page** to add/edit/delete products.
- Mobile app supports:
  - User mode: browse products.
  - Seller mode: add/edit product.
- Live-ready architecture with cloud database (Firebase).

---

## 1) Firebase setup

1. Create a Firebase project.
2. Enable Firestore Database.
3. Create `products` and `orders` collections.
4. Copy web app credentials from Firebase project settings.

### Web env

```bash
cp web/.env.example web/.env
```

### Mobile env

```bash
cp mobile/.env.example mobile/.env
```

Fill all values in both env files.

---

## 2) Run web app

```bash
cd web
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

---

## 3) Run mobile app (Android/iOS)

```bash
cd mobile
npm install
npm start
```

Then open in Expo Go or run emulator:

```bash
npm run android
npm run ios
```

---

## 4) Go live (deployment)

### Web deployment (Vercel/Netlify)

- Import `web/` as project root.
- Set all `VITE_FIREBASE_*` env variables in hosting dashboard.
- Deploy.

### Mobile production release

Use Expo EAS Build:

```bash
npm install -g eas-cli
cd mobile
eas login
eas build --platform android
eas build --platform ios
```

Upload generated builds to Play Store/App Store.

---

## Notes

- This starter is intentionally simple and easy to customize.
- For enterprise production, add authentication, payment gateway (Razorpay/Stripe), role-based authorization, and hardened Firestore security rules.
