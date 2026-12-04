import React, { useState } from "react";
import { StarFilled, PhoneOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input } from "antd";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES, Dish, formatVND } from "../data";
import { useDishes, useShop } from "../siteData";
import DeliveryButtons from "../components/DeliveryButtons";
import DishImage from "../components/DishImage";
import { useDishLightbox } from "../components/DishLightbox";
import LoadState from "../components/LoadState";

/** Bỏ dấu tiếng Việt để gõ "bun bo" vẫn tìm ra "Bún bò". */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();

const DishRow: React.FC<{ d: Dish; onOpen: (d: Dish) => void }> = ({ d, onOpen }) => (
  <li className="dish">
    <DishImage dish={d} />
    <div className="dish__body">
      <div className="dish__line">
        <h3>
          <button type="button" className="dish-open" aria-haspopup="dialog" onClick={() => onOpen(d)}>
            {d.name}
          </button>
        </h3>
        <span className="dish__leader" aria-hidden="true" />
        <span className="price">{formatVND(d.price)}</span>
      </div>
      {d.description && <p>{d.description}</p>}
      {d.signature && (
        <div className="marks">
          <span className="mark mark--star"><StarFilled /> Đặc trưng</span>
        </div>
      )}
    </div>
  </li>
);

const Menu: React.FC = () => {
  const shop = useShop();
  const { data: dishes, status, retry } = useDishes();
  // Bộ lọc loại món nằm trên URL để chia sẻ được và giữ nguyên khi tải lại trang.
  const [params, setParams] = useSearchParams();
  const filter = CATEGORIES.find((c) => c === params.get("loai"));
  const { show, lightbox } = useDishLightbox();
  const [query, setQuery] = useState("");
  const needle = fold(query);

  const update = (key: string, value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Món khớp ô tìm kiếm (theo tên hoặc mô tả); số đếm trên thẻ loại cũng theo kết quả này.
  const matches = needle
    ? dishes.filter((d) => fold(`${d.name} ${d.description}`).includes(needle))
    : dishes;

  // Khi xem tất cả hoặc đang tìm, ẩn những mục không có món nào.
  const groups = (filter ? [filter] : CATEGORIES)
    .map((c) => ({ name: c, list: matches.filter((d) => d.category === c) }))
    .filter((g) => g.list.length > 0 || (filter && !needle));
  const shown = groups.reduce((n, g) => n + g.list.length, 0);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Thực đơn</h1>
          <p>
            Nấu mới mỗi sáng
            {shop.openHour !== null && `, bán từ ${shop.openHour}:00 đến ${shop.closeHour}:00`}.
          </p>
          <div className="search" role="search">
            <Input
              size="large"
              allowClear
              prefix={<SearchOutlined />}
              placeholder="Tìm món, ví dụ: bún bò, chả cua…"
              aria-label="Tìm món"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="filters">
        <div className="container filters__row">
          <div className="filters__tabs" role="group" aria-label="Loại món">
            {[undefined, ...CATEGORIES].map((c) => (
              <button key={c ?? "all"} type="button" aria-pressed={filter === c} onClick={() => update("loai", c)}>
                {c ?? "Tất cả"}
                {status === "ready" && (
                  <small>{c ? matches.filter((d) => d.category === c).length : matches.length}</small>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container section menu">
        <LoadState status={status} retry={retry} error="Chưa tải được thực đơn. Vui lòng kiểm tra kết nối mạng." />
        {status === "ready" && !dishes.length && (
          <p className="empty">Quán đang cập nhật thực đơn, bạn quay lại sau nhé.</p>
        )}
        {status === "ready" && !!dishes.length && !!needle && shown === 0 && (
          <div className="empty" role="status">
            <p>Không tìm thấy món nào khớp “{query.trim()}”.</p>
            <Button className="btn-line" onClick={() => setQuery("")}>Xoá tìm kiếm</Button>
          </div>
        )}
        {status === "ready" && groups.map((g) => (
          <section key={g.name}>
            <h2>
              {g.name}
              <small>{g.list.length} món</small>
            </h2>
            {g.list.length ? (
              <ul className="dishes">
                {g.list.map((d) => <DishRow d={d} onOpen={show} key={d.id} />)}
              </ul>
            ) : (
              <p className="empty">Mục này chưa có món nào.</p>
            )}
          </section>
        ))}
        {(shop.phone || shop.delivery.length > 0) && (
          <div className="order">
            <p>{shop.delivery.length ? "Đặt món giao tận nơi" : "Muốn hỏi quán còn món không?"}</p>
            <div className="actions">
              <DeliveryButtons className="btn-line" />
              {shop.phone && (
                <Button type="primary" className="btn-chili" size="large" icon={<PhoneOutlined />} href={shop.tel}>
                  Gọi {shop.phone}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      {lightbox}
    </>
  );
};

export default Menu;
