# Bún bò Huế Phương Dung
CRA + TypeScript + Ant Design + react-router-dom + @ant-design/icons

    npm install
    npm start

## Content
The menu, dish photos, and shop/contact details come from Firestore and are edited at `/admin`:

- `dishes` collection: name, description, category, price, signature, available, order, image
- `site/shop` document: name, address, phone, hours, openHour, closeHour, latitude, longitude, email, zalo, facebook, instagram, tiktok, shopeeFood, grabFood (links to the shop on each delivery app)

The site needs the `REACT_APP_FIREBASE_*` variables (see `.env.example`) at build time.
Empty contact fields are hidden. A dish without a photo shows an illustration (src/components/DishArt.tsx).
Fonts (self-hosted): Lobster, Lora, Sriracha.

## SEO
- `npm run build` prerenders `/`, `/thuc-don`, `/gioi-thieu` and the 404 page to static HTML (`scripts/prerender.tsx`), using the Firestore data at that moment.
- Titles, descriptions, social tags and schema.org data live in `src/seo.ts`.
- The home page targets "bún bò gần đây" (title, description, "Tìm bún bò gần đây?" section with map). The neighbourhood name is `AREA` in `src/shop.ts`.
- Visitors always see current data, but the static HTML only changes on a new deploy: redeploy after editing the menu or shop info.
- A new public page needs an entry in `src/seo.ts` (`PAGES`, `getSeo`), `public/sitemap.xml` and `netlify.toml`.


## Showing up for "near me" searches
"Near me" results depend mostly on Google's local listing, which code in this repo cannot change:
1. Claim and verify the shop on [Google Business Profile](https://business.google.com), with a bún bò / Vietnamese restaurant category.
2. Use the same name, address and phone there, on this site and on delivery apps and social pages.
3. Place the map pin on the shop entrance, and save the same coordinates at `/admin`.
4. Keep hours (including holidays) current, add photos, ask diners for reviews and reply to them.
5. After deploying, request indexing of the home page in Google Search Console.
