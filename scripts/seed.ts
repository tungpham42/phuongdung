// One-off import of src/data.ts + src/shop.ts into Firestore.
//   Option A (Netlify injects the site's env vars):
//     npx netlify dev:exec npx tsx scripts/seed.ts
//   Option B: put FIREBASE_* in .env.local, then: npx tsx scripts/seed.ts
import * as dotenv from "dotenv";
import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { dishes } from "../src/data";
import { SHOP } from "../src/shop";

dotenv.config({ path: ".env.local" });

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY!.replace(/\\n/g, "\n"),
  }),
});
const db = getFirestore();

(async () => {
  const batch = db.batch();
  dishes.forEach((d, i) => {
    const { id, image, ...rest } = d;
    batch.set(db.collection("dishes").doc(String(id)), {
      ...rest,
      spicy: !!d.spicy,
      signature: !!d.signature,
      available: true,
      order: i,
      image: { url: image, publicId: "" }, // existing Wikimedia URLs; no Cloudinary asset yet
    });
  });
  const { tel, map, ...shop } = SHOP; // tel + map are derived on the client
  batch.set(db.collection("site").doc("shop"), shop);
  await batch.commit();
  console.log(`Seeded ${dishes.length} dishes + shop info.`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
