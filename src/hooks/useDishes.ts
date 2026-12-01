import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../firebase";
import { Dish, dishes as staticDishes } from "../data";

let cache: Promise<Dish[]> | null = null;

// Firestore stores image as { url, publicId }; the site's Dish.image is a plain URL string.
const load = () =>
  (cache ??= getDocs(collection(firestore, "dishes")).then((snap) =>
    snap.docs
      .map((d) => {
        const x = d.data() as any;
        return {
          ...x,
          id: /^\d+$/.test(d.id) ? Number(d.id) : d.id,
          image: x.image?.url ?? "",
          order: x.order ?? 0,
        };
      })
      .filter((x) => x.available !== false)
      .sort((a, b) => a.order - b.order) as Dish[]
  ));

/** Live dishes from Firestore; the static list in data.ts shows first and is the fallback. */
export function useDishes(): Dish[] {
  const [items, setItems] = useState<Dish[]>(staticDishes);
  useEffect(() => {
    load()
      .then((rows) => rows.length && setItems(rows))
      .catch(() => { cache = null; });
  }, []);
  return items;
}
