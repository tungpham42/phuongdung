# Bún bò Huế Phương Dung
CRA + TypeScript + Ant Design + react-router-dom + @ant-design/icons

    npm install
    npm start

## Content
The menu, dish photos, and shop/contact details come from Firestore and are edited at `/admin`:

- `dishes` collection: name, description, category, price, signature, available, order, image
- `site/shop` document: name, address, phone, hours, openHour, closeHour, email, zalo, facebook, instagram, tiktok

The site needs the `REACT_APP_FIREBASE_*` variables (see `.env.example`) at build time.
Empty contact fields are hidden. A dish without a photo shows an illustration (src/components/DishArt.tsx).
Fonts (self-hosted): Lobster, Lora, Sriracha.

## SEO
- `npm run build` prerenders `/`, `/thuc-don`, `/gioi-thieu` and the 404 page to static HTML (`scripts/prerender.tsx`), using the Firestore data at that moment.
- Titles, descriptions, social tags and schema.org data live in `src/seo.ts`.
- Visitors always see current data, but the static HTML only changes on a new deploy: redeploy after editing the menu or shop info.
- A new public page needs an entry in `src/seo.ts` (`PAGES`, `getSeo`), `public/sitemap.xml` and `netlify.toml`.
