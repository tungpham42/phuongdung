# Admin panel setup

## 1. Install
    npm i firebase firebase-admin cloudinary
    npm i -D @vercel/node dotenv tsx

## 2. Copy files
Unzip over the repo root. This REPLACES `src/App.tsx`, `src/shop.ts`, `src/data.ts` (only change: `id: number | string`) and `vercel.json` (merge if yours has more).

## 3. Switch components to live data
    grep -rn "SHOP\b" src       # in components: const shop = useShop();  (import from "../shop")  -> shop.name, shop.tel, ...
    grep -rn "dishes" src       # in components: const dishes = useDishes();  (import from "../hooks/useDishes")
`SHOP` / `dishes` stay exported as the fallback, so nothing breaks while you migrate.

## 4. Firebase
- Authentication → enable Email/Password, create your admin user.
- Firestore → create DB, deploy `firestore.rules` (`firebase deploy --only firestore:rules`).
- Project settings → Service accounts → generate key → FIREBASE_* env vars.
- `vercel env pull .env.local && node scripts/set-admin.js you@example.com`, then sign in again.
- Import your current menu + shop info: `npx tsx scripts/seed.ts`

## 5. Cloudinary + Vercel
Put every variable from `.env.example` into Vercel → Settings → Environment Variables. Develop with `vercel dev` (plain `npm start` has no /api).
Admin lives at `/admin`.
