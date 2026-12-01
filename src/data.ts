// Keep in sync with CATEGORIES in api/_lib/resources.ts
export const CATEGORIES = ["Bún bò", "Đồ uống"] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  signature: boolean;
  /** Empty string when the dish has no photo. */
  image: string;
}

export const formatVND = (n: number) => n.toLocaleString("vi-VN") + "₫";
