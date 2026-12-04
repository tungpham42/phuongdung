/**
 * Title, meta tags and schema.org data for each public page.
 * Used twice: by scripts/prerender.tsx at build time and by AppLayout in the browser.
 */
import { CATEGORIES, Dish } from "./data";
import { AREA, BRAND, Shop } from "./shop";

export const SITE_URL = "https://bunbophuongdung.com";
export const OG_IMAGE = `${SITE_URL}/1200x630.jpg`;

/** Public pages that are prerendered. Keep in sync with public/sitemap.xml. */
export const PAGES = ["/", "/thuc-don", "/gioi-thieu"];

export interface Seo {
  title: string;
  description: string;
  /** Empty for pages that must not be indexed. */
  url: string;
}

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export const getSeo = (pathname: string, shop: Shop): Seo => {
  const path = normalize(pathname);
  const where = shop.address ? ` Địa chỉ: ${shop.address}.` : "";
  const when = shop.hours ? ` Giờ bán: ${shop.hours}.` : "";
  const url = SITE_URL + path;

  switch (path) {
    case "/":
      return {
        title: `Bún bò gần đây ở ${AREA} | ${shop.name}`,
        description: `Tìm bún bò gần đây? Ghé ${shop.name} tại ${AREA}.${where}${when} Xem thực đơn, chỉ đường và gọi quán.`,
        url,
      };
    case "/thuc-don":
      return {
        title: `Thực đơn và giá | ${shop.name}`,
        description: `Thực đơn và giá các món bún bò Huế, đồ uống tại ${shop.name}.${where}${when}`,
        url,
      };
    case "/gioi-thieu":
      return {
        title: `Về đầu bếp Phương Dung | ${shop.name}`,
        description: `Chuyện bếp của đầu bếp Phương Dung: mang công thức bún bò Huế vào Sài Gòn, giữ trọn vị cay, ngọt, thơm.${where}`,
        url,
      };
    default:
      return {
        title: `Không tìm thấy trang | ${shop.name}`,
        description: "Trang bạn tìm không tồn tại.",
        url: "",
      };
  }
};

/** Every <meta> that depends on the page, as [attribute, key, content]. */
export const metaTags = (seo: Seo, shop: Shop): [string, string, string][] => [
  ["name", "description", seo.description],
  [
    "name",
    "robots",
    seo.url ? "index, follow, max-image-preview:large" : "noindex",
  ],
  ["property", "og:type", "website"],
  ["property", "og:locale", "vi_VN"],
  ["property", "og:site_name", shop.name],
  ["property", "og:title", seo.title],
  ["property", "og:description", seo.description],
  ["property", "og:url", seo.url || SITE_URL + "/"],
  ["property", "og:image", OG_IMAGE],
  ["property", "og:image:width", "1200"],
  ["property", "og:image:height", "630"],
  ["property", "og:image:alt", `Mặt tiền quán ${shop.name}`],
  ["name", "twitter:card", "summary_large_image"],
  ["name", "twitter:title", seo.title],
  ["name", "twitter:description", seo.description],
  ["name", "twitter:image", OG_IMAGE],
];

const time = (h: number) => {
  if (h >= 24) return "23:59";
  const minutes = Math.round(h * 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
};

/** schema.org graph; only states what is saved in the admin panel. */
export const jsonLd = (pathname: string, shop: Shop, dishes: Dish[]) => {
  const path = normalize(pathname);
  const seo = getSeo(path, shop);
  if (!seo.url) return null;

  const prices = dishes.map((d) => d.price).filter((p) => p > 0);
  // Zalo links are a chat contact rather than a public profile.
  const profiles = shop.socials
    .filter((s) => s.kind !== "zalo")
    .map((s) => s.url);

  const restaurant = {
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: shop.name,
    // Spelling used by people who type without Vietnamese accents.
    ...(shop.name === BRAND && { alternateName: "Bun Bo Hue Phuong Dung" }),
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    servesCuisine: ["Bún bò Huế", "Vietnamese"],
    menu: `${SITE_URL}/thuc-don`,
    ...(shop.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: shop.address,
        addressCountry: "VN",
      },
      hasMap: shop.map,
    }),
    ...(shop.geo && {
      geo: { "@type": "GeoCoordinates", ...shop.geo },
    }),
    ...(shop.phone && { telephone: shop.phone }),
    ...(shop.email && { email: shop.email }),
    ...(shop.openHour !== null &&
      shop.closeHour !== null && {
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: time(shop.openHour),
          closes: time(shop.closeHour),
        },
      }),
    ...(prices.length > 0 && {
      priceRange: `${Math.min(...prices)}–${Math.max(...prices)} VND`,
    }),
    ...(profiles.length > 0 && { sameAs: profiles }),
    ...(shop.delivery.length > 0 && {
      potentialAction: {
        "@type": "OrderAction",
        target: shop.delivery.map((d) => d.url),
      },
    }),
  };

  const graph: object[] = [
    restaurant,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: shop.name,
      inLanguage: "vi",
    },
    {
      "@type": "WebPage",
      "@id": `${seo.url}#webpage`,
      url: seo.url,
      name: seo.title,
      description: seo.description,
      inLanguage: "vi",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#restaurant` },
    },
  ];

  if (path === "/thuc-don" && dishes.length) {
    graph.push({
      "@type": "Menu",
      "@id": `${seo.url}#menu`,
      url: seo.url,
      inLanguage: "vi",
      hasMenuSection: CATEGORIES.map((category) => ({
        "@type": "MenuSection",
        name: category,
        hasMenuItem: dishes
          .filter((d) => d.category === category)
          .map((d) => ({
            "@type": "MenuItem",
            name: d.name,
            ...(d.description && { description: d.description }),
            ...(d.image && { image: d.image }),
            ...(d.price > 0 && {
              offers: {
                "@type": "Offer",
                price: d.price,
                priceCurrency: "VND",
              },
            }),
          })),
      })).filter((s) => s.hasMenuItem.length),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

/** JSON that is safe to place inside a <script> element. */
export const scriptJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

const upsert = (selector: string, create: () => HTMLElement) =>
  document.head.querySelector(selector) ?? document.head.appendChild(create());

/** Keeps <head> correct while the visitor moves between pages. */
export const applySeo = (pathname: string, shop: Shop) => {
  const seo = getSeo(pathname, shop);
  document.title = seo.title;

  for (const [attr, key, content] of metaTags(seo, shop)) {
    upsert(`meta[${attr}="${key}"]`, () => {
      const el = document.createElement("meta");
      el.setAttribute(attr, key);
      return el;
    }).setAttribute("content", content);
  }

  if (seo.url) {
    upsert('link[rel="canonical"]', () => {
      const el = document.createElement("link");
      el.rel = "canonical";
      return el;
    }).setAttribute("href", seo.url);
  } else {
    document.head.querySelector('link[rel="canonical"]')?.remove();
  }
};

export const applyJsonLd = (pathname: string, shop: Shop, dishes: Dish[]) => {
  const data = jsonLd(pathname, shop, dishes);
  if (!data) {
    document.getElementById("ld-json")?.remove();
    return;
  }
  upsert("#ld-json", () => {
    const el = document.createElement("script");
    el.id = "ld-json";
    el.type = "application/ld+json";
    return el;
  }).textContent = scriptJson(data);
};
