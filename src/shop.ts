import { useEffect, useState } from "react";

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

// Giờ hiện tại tại Việt Nam, không phụ thuộc múi giờ của máy khách.
const vnHour = () => (new Date().getUTCHours() + 7) % 24;

export const useOpenNow = () => {
  const [hour, setHour] = useState(vnHour);
  useEffect(() => {
    const t = window.setInterval(() => setHour(vnHour()), 30000);
    return () => window.clearInterval(t);
  }, []);
  const open = hour >= SHOP.openHour && hour < SHOP.closeHour;
  const label = open
    ? `Đang mở cửa, đến ${SHOP.closeHour}:00`
    : `Đã nghỉ, mở lại ${SHOP.openHour}:00 ${hour < SHOP.openHour ? "hôm nay" : "ngày mai"}`;
  return { open, label };
};
