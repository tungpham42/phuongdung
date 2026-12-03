import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
} from "firebase/firestore";
import { firestore } from "./firebase";
import { CATEGORIES, Dish } from "./data";
import { buildShop, Shop } from "./shop";

export type Status = "loading" | "ready" | "error";

/** Data captured at build time and embedded in the prerendered HTML. */
export interface InitialData {
  shop?: Shop;
  dishes?: Dish[];
}

declare global {
  interface Window {
    __SITE_DATA__?: InitialData;
  }
}

interface Resource<T> {
  data: T;
  status: Status;
  retry: () => void;
}

export const loadShop = async (): Promise<Shop> => {
  const snap = await getDocFromServer(doc(firestore, "site", "shop"));
  return buildShop(snap.data());
};

/** Firestore stores image as { url, publicId }; the site only needs the URL. */
export const loadDishes = async (): Promise<Dish[]> => {
  const snap = await getDocsFromServer(collection(firestore, "dishes"));
  return snap.docs
    .map((d) => ({ id: d.id, x: d.data() }))
    .filter(({ x }) => x.available !== false && CATEGORIES.includes(x.category))
    .sort((a, b) => (a.x.order ?? 0) - (b.x.order ?? 0))
    .map(({ id, x }) => ({
      id,
      name: x.name ?? "",
      description: x.description ?? "",
      price: Number(x.price) || 0,
      category: x.category,
      signature: !!x.signature,
      image: x.image?.url ?? "",
    }));
};

function useResource<T>(
  load: () => Promise<T>,
  empty: T,
  initial?: T,
): Resource<T> {
  // With build-time data the page is ready at once and refreshes quietly.
  const [state, setState] = useState<{ data: T; status: Status }>({
    data: initial ?? empty,
    status: initial === undefined ? "loading" : "ready",
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setState((s) => (s.status === "ready" ? s : { ...s, status: "loading" }));
    load()
      .then((data) => alive && setState({ data, status: "ready" }))
      .catch((e) => {
        console.error("Firestore read failed", e);
        if (alive)
          setState((s) => (s.status === "ready" ? s : { ...s, status: "error" }));
      });
    return () => {
      alive = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}

const noDishes: Dish[] = [];
const emptyShop = buildShop();

const SiteContext = createContext<{
  shop: Resource<Shop>;
  dishes: Resource<Dish[]>;
} | null>(null);

/** Loads the data managed in the admin panel once for all public pages. */
export const SiteDataProvider = ({
  children,
  initial,
}: {
  children: React.ReactNode;
  initial?: InitialData;
}) => {
  const shop = useResource(loadShop, emptyShop, initial?.shop);
  const dishes = useResource(loadDishes, noDishes, initial?.dishes);
  return (
    <SiteContext.Provider value={{ shop, dishes }}>
      {children}
    </SiteContext.Provider>
  );
};

const useSite = () => {
  const site = useContext(SiteContext);
  if (!site) throw new Error("SiteDataProvider is missing");
  return site;
};

/** Contact fields are empty until loaded, so render them conditionally. */
export const useShop = () => useSite().shop.data;
export const useShopResource = () => useSite().shop;
export const useDishes = () => useSite().dishes;

// Giờ hiện tại tại Việt Nam, không phụ thuộc múi giờ của máy khách.
const vnHour = () => (new Date().getUTCHours() + 7) % 24;

/**
 * Current hour in Vietnam, refreshed while the page stays open. null during the
 * build, so prerendered HTML never states whether the shop is open "now".
 */
export const useVnHour = () => {
  const [hour, setHour] = useState(() =>
    typeof window === "undefined" ? null : vnHour(),
  );
  useEffect(() => {
    const t = window.setInterval(() => setHour(vnHour()), 30000);
    return () => window.clearInterval(t);
  }, []);
  return hour;
};

/** null when opening hours are unknown. */
export const useOpenNow = () => {
  const { openHour, closeHour } = useShop();
  const hour = useVnHour();
  if (hour === null || openHour === null || closeHour === null) return null;
  const overnight = closeHour < openHour;
  const open = overnight
    ? hour >= openHour || hour < closeHour
    : hour >= openHour && hour < closeHour;
  const label = open
    ? `Đang mở cửa, đến ${closeHour}:00`
    : `Đã nghỉ, mở lại ${openHour}:00 ${hour < openHour ? "hôm nay" : "ngày mai"}`;
  return { open, label };
};
