// Usage (Netlify injects the site's env vars):
//   npx netlify dev:exec node scripts/set-admin.js you@example.com
// or put FIREBASE_* in .env.local and run: node scripts/set-admin.js you@example.com
require("dotenv").config({ path: ".env.local" });
const { cert, initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
});

(async () => {
  const email = process.argv[2];
  if (!email) throw new Error("Pass the admin email");
  const user = await getAuth().getUserByEmail(email);
  await getAuth().setCustomUserClaims(user.uid, { admin: true });
  console.log(
    `${email} is now an admin. Sign out and in again to refresh the token.`,
  );
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
