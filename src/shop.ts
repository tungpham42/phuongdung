/** Shop & contact info, read from the Firestore document site/shop (edited at /admin/shop). */

/** Brand name shown until Firestore answers, or if no name has been saved. */
export const BRAND = "Bún bò Huế Phương Dung";

export type SocialKind = "zalo" | "facebook" | "instagram" | "tiktok";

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
  /** Derived links; empty when the source field is empty. */
  tel: string;
  map: string;
  socials: { kind: SocialKind; label: string; url: string }[];
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const hour = (v: unknown) =>
  typeof v === "number" && v >= 0 && v <= 24 ? v : null;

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

export const buildShop = (remote: Record<string, unknown> = {}): Shop => {
  const address = text(remote.address);
  const phone = text(remote.phone);
  let openHour = hour(remote.openHour);
  let closeHour = hour(remote.closeHour);
  if (openHour === null || closeHour === null || openHour === closeHour) {
    openHour = closeHour = null;
  }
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
    tel: phone ? "tel:" + phone.replace(/[^\d+]/g, "") : "",
    map: address
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)
      : "",
    socials: SOCIALS.map(({ kind, label, base }) => ({
      kind,
      label,
      url: socialUrl(kind, base, text(remote[kind])),
    })).filter((s) => s.url),
  };
};
