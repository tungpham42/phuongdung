import { useEffect, useState } from 'react';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { firestore } from '../firebase';

/** Public read from Firestore, falling back to the static data while loading / if empty. */
export function useCollection<T>(name: string, fallback: T[]): T[] {
  const [items, setItems] = useState<T[]>(fallback);
  useEffect(() => {
    getDocs(collection(firestore, name))
      .then((snap) => {
        const rows = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }) as any)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        if (rows.length) setItems(rows as T[]);
      })
      .catch(() => {});
  }, [name]);
  return items;
}

export function useShop<T extends object>(fallback: T): T {
  const [shop, setShop] = useState<T>(fallback);
  useEffect(() => {
    getDoc(doc(firestore, 'site', 'shop'))
      .then((s) => s.exists() && setShop({ ...fallback, ...(s.data() as T) }))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return shop;
}
