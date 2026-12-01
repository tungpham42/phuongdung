import { createContext, createElement, ReactNode, useContext, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "./firebase";

// Default / fallback values. The admin panel (Firestore site/shop) overrides these.
export const SHOP = {
  name: "Bún bò Huế Phương Dung",
  address: "123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh",
  phone: "0900 123 456",
  tel: "tel:0900123456",
  hours: "6:00 – 14:00 hằng ngày",
  openHour: 6,
  closeHour: 14,
  map:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh"),
};

export type Shop = typeof SHOP & {
  email?: string;
  zalo?: string;
  facebook?: string;
  instagram?: string;
  tiktok?: string;
};

/** Merge Firestore values over the defaults and re-derive tel + map link. */
export const buildShop = (remote: Partial<Shop> = {}): Shop => {
  const m = { ...SHOP, ...remote };
  return {
    ...m,
    tel: "tel:" + m.phone.replace(/[^\d+]/g, ""),
    map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.address),
  };
};

const ShopContext = createContext<Shop>(buildShop());

/** Use this in components instead of importing SHOP directly. */
export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [shop, setShop] = useState<Shop>(buildShop());
  useEffect(() => {
    getDoc(doc(firestore, "site", "shop"))
      .then((s) => s.exists() && setShop(buildShop(s.data() as Partial<Shop>)))
      .catch(() => {});
  }, []);
  return createElement(ShopContext.Provider, { value: shop }, children);
};

// Giờ hiện tại tại Việt Nam, không phụ thuộc múi giờ của máy khách.
const vnHour = () => (new Date().getUTCHours() + 7) % 24;

export const useOpenNow = () => {
  const shop = useShop();
  const [hour, setHour] = useState(vnHour);
  useEffect(() => {
    const t = window.setInterval(() => setHour(vnHour()), 30000);
    return () => window.clearInterval(t);
  }, []);
  const open = hour >= shop.openHour && hour < shop.closeHour;
  const label = open
    ? `Đang mở cửa, đến ${shop.closeHour}:00`
    : `Đã nghỉ, mở lại ${shop.openHour}:00 ${hour < shop.openHour ? "hôm nay" : "ngày mai"}`;
  return { open, label };
};
