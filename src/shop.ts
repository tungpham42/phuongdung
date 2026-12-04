/** Shop & contact info, read from the Firestore document site/shop (edited at /admin/shop). */

/** Brand name shown until Firestore answers, or if no name has been saved. */
export const BRAND = "Bún bò Huế Phương Dung";

/** Neighbourhood named in page titles and headings. */
export const AREA = "Phú Mỹ Hưng";

export type SocialKind = "zalo" | "facebook" | "instagram" | "tiktok";

export type DeliveryKind = "shopeeFood" | "grabFood";

export interface Shop {
  name: string;
  address: string;
  phone: string;
  /** Opening hours as displayed to visitors. */
  hours: string;
  /** null when no valid opening hours are saved. */
  openHour: number | null;
  closeHour: number | null;
  email: string;
  /** Map position; null unless both coordinates are saved. */
  geo: { latitude: number; longitude: number } | null;
  /** Derived links; empty when the source field is empty. */
  tel: string;
  map: string;
  /** Google Maps route from the visitor's location to the shop. */
  directions: string;
  /** Google Maps iframe source. */
  mapEmbed: string;
  socials: { kind: SocialKind; label: string; url: string }[];
  /** Ordering pages on delivery apps; only those with a valid link saved. */
  delivery: { kind: DeliveryKind; label: string; url: string }[];
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const hour = (v: unknown) =>
  typeof v === "number" && v >= 0 && v <= 24 ? v : null;

/** 0 counts as empty: the admin API stores a cleared number field as 0. */
const coordinate = (v: unknown, limit: number) =>
  typeof v === "number" && v !== 0 && Math.abs(v) <= limit ? v : null;

const SOCIALS: { kind: SocialKind; label: string; base: string }[] = [
  { kind: "zalo", label: "Zalo", base: "https://zalo.me/" },
  { kind: "facebook", label: "Facebook", base: "https://www.facebook.com/" },
  { kind: "instagram", label: "Instagram", base: "https://www.instagram.com/" },
  { kind: "tiktok", label: "TikTok", base: "https://www.tiktok.com/@" },
];

/** Accepts a full link, a link without https://, a handle, or (Zalo) a phone number. */
const socialUrl = (kind: SocialKind, base: string, value: string) => {
  if (/^https?:\/\//i.test(value)) return value;
  if (/^(www\.)?[\w-]+\.(com|me|vn)\//i.test(value)) return "https://" + value;
  const handle = kind === "zalo" ? value.replace(/[^\d]/g, "") : value.replace(/^@/, "");
  return handle ? base + encodeURIComponent(handle) : "";
};

export const DELIVERY_APPS: { kind: DeliveryKind; label: string }[] = [
  { kind: "shopeeFood", label: "ShopeeFood" },
  { kind: "grabFood", label: "GrabFood" },
];

/**
 * Accepts a link with or without https://. Anything else (a shop name, text
 * copied around the link) gives "", so visitors never get a broken button.
 */
export const deliveryUrl = (value: unknown) => {
  const link = text(value);
  if (/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(link)) return link;
  return /^([\w-]+\.)+[a-z]{2,}\/\S*$/i.test(link) ? "https://" + link : "";
};

export const buildShop = (remote: Record<string, unknown> = {}): Shop => {
  const address = text(remote.address);
  const phone = text(remote.phone);
  let openHour = hour(remote.openHour);
  let closeHour = hour(remote.closeHour);
  if (openHour === null || closeHour === null || openHour === closeHour) {
    openHour = closeHour = null;
  }
  const latitude = coordinate(remote.latitude, 90);
  const longitude = coordinate(remote.longitude, 180);
  const geo =
    latitude === null || longitude === null ? null : { latitude, longitude };
  // Exact coordinates when saved, otherwise the written address.
  const place = encodeURIComponent(
    geo ? `${geo.latitude},${geo.longitude}` : address,
  );
  return {
    name: text(remote.name) || BRAND,
    address,
    phone,
    hours:
      text(remote.hours) ||
      (openHour === null ? "" : `${openHour}:00 – ${closeHour}:00`),
    openHour,
    closeHour,
    email: text(remote.email),
    geo,
    tel: phone ? "tel:" + phone.replace(/[^\d+]/g, "") : "",
    map: address
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)
      : "",
    directions: place
      ? "https://www.google.com/maps/dir/?api=1&destination=" + place
      : "",
    mapEmbed: place
      ? `https://www.google.com/maps?q=${place}&z=16&hl=vi&output=embed`
      : "",
    socials: SOCIALS.map(({ kind, label, base }) => ({
      kind,
      label,
      url: socialUrl(kind, base, text(remote[kind])),
    })).filter((s) => s.url),
    delivery: DELIVERY_APPS.map(({ kind, label }) => ({
      kind,
      label,
      url: deliveryUrl(remote[kind]),
    })).filter((d) => d.url),
  };
};
