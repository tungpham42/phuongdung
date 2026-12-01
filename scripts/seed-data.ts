// Sample data used ONLY by scripts/seed.ts to initialise an empty Firestore.
// The website never reads this file: edit the live menu and shop info at /admin.
import type { Category } from "../src/data";

interface SeedDish {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  spicy?: boolean;
  signature?: boolean;
  image: string;
}

// Hình ảnh: thay bằng ảnh của quán trong public/images/ (ví dụ "/images/bun-bo-dac-biet.jpg").
const wiki = (file: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=800`;

export const dishes: SeedDish[] = [
  {
    id: 1,
    name: "Bún bò Huế đặc biệt",
    description:
      "Giò heo, bắp bò, chả cua, huyết và nước dùng hầm xương 8 tiếng.",
    price: 75000,
    category: "Bún bò",
    spicy: true,
    signature: true,
    image: wiki("Bún_bò_Huế.jpg"),
  },
  {
    id: 2,
    name: "Bún bò Huế truyền thống",
    description: "Bắp bò, chả lụa và sả thơm, đúng vị cố đô.",
    price: 55000,
    category: "Bún bò",
    spicy: true,
    signature: true,
    image: wiki("Bún_bò_Huế_2.jpg"),
  },
  {
    id: 3,
    name: "Bún giò heo",
    description: "Giò heo mềm sần sật, nước lèo ngọt thanh.",
    price: 60000,
    category: "Bún bò",
    image: wiki("Bun_bo_Hue.jpg"),
  },
  {
    id: 4,
    name: "Bún bò nạm gân",
    description: "Nạm và gân bò hầm mềm tan trong miệng.",
    price: 65000,
    category: "Bún bò",
    spicy: true,
    image: wiki("Bun_bo_hue.jpg"),
  },
  {
    id: 5,
    name: "Chả cua Huế",
    description: "Chả cua hấp thủ công, thêm vào tô hoặc ăn riêng.",
    price: 20000,
    category: "Ăn kèm",
    image: wiki("Chả_cua.jpg"),
  },
  {
    id: 6,
    name: "Bánh bèo chén",
    description: "Bánh bèo tôm chấy, mỡ hành, nước mắm Huế.",
    price: 35000,
    category: "Ăn kèm",
    image: wiki("Bánh_bèo.jpg"),
  },
  {
    id: 7,
    name: "Trà tắc",
    description: "Trà tắc mát lạnh giải vị cay.",
    price: 15000,
    category: "Đồ uống",
    image: wiki("Kumquat_tea.jpg"),
  },
  {
    id: 8,
    name: "Nước sâm",
    description: "Sâm thanh nhiệt nấu từ thảo mộc tươi.",
    price: 12000,
    category: "Đồ uống",
    image: wiki("Nước_sâm.jpg"),
  },
];

export const shop = {
  name: "Bún bò Huế Phương Dung",
  address: "123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh",
  phone: "0900 123 456",
  hours: "6:00 – 14:00 hằng ngày",
  openHour: 6,
  closeHour: 14,
};
