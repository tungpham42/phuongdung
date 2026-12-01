# Admin panel setup

## 1. Install
    npm i firebase firebase-admin cloudinary
    npm i -D @vercel/node dotenv tsx

## 2. Data
The public site reads everything from Firestore (`dishes` and `site/shop`); there is no built-in fallback.
For a new, empty project, seed it once (step 3).

## 3. Firebase
- Authentication → enable Email/Password, create your admin user.
- Firestore → create DB, deploy `firestore.rules` (`firebase deploy --only firestore:rules`).
- Project settings → Service accounts → generate key → FIREBASE_* env vars.
- `vercel env pull .env.local && node scripts/set-admin.js you@example.com`, then sign in again.
- Empty database only: load sample data with `npx tsx scripts/seed.ts`, then edit it at `/admin`. Re-running overwrites those entries.

## 4. Cloudinary + Vercel
Put every variable from `.env.example` into Vercel → Settings → Environment Variables. Develop with `vercel dev` (plain `npm start` has no /api).
Admin lives at `/admin`.
