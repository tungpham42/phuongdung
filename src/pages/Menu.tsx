import React from "react";
import { StarFilled, PhoneOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES, Dish, formatVND } from "../data";
import { useDishes, useShop } from "../siteData";
import DishImage from "../components/DishImage";
import { useDishLightbox } from "../components/DishLightbox";
import LoadState from "../components/LoadState";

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
  // Bộ lọc nằm trên URL để chia sẻ được và giữ nguyên khi tải lại trang.
  const [params, setParams] = useSearchParams();
  const filter = CATEGORIES.find((c) => c === params.get("loai"));
  const { show, lightbox } = useDishLightbox();

  const update = (key: string, value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Khi xem tất cả, ẩn những mục chưa có món nào.
  const groups = (filter ? [filter] : CATEGORIES.filter((c) => dishes.some((d) => d.category === c))).map((c) => ({
    name: c,
    list: dishes.filter((d) => d.category === c),
  }));

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Thực đơn</h1>
          <p>
            Nấu mới mỗi sáng
            {shop.openHour !== null && `, bán từ ${shop.openHour}:00 đến ${shop.closeHour}:00`}.
          </p>
        </div>
      </section>

      <div className="filters">
        <div className="container filters__row">
          <div className="filters__tabs" role="group" aria-label="Loại món">
            {[undefined, ...CATEGORIES].map((c) => (
              <button key={c ?? "all"} type="button" aria-pressed={filter === c} onClick={() => update("loai", c)}>
                {c ?? "Tất cả"}
                {status === "ready" && (
                  <small>{c ? dishes.filter((d) => d.category === c).length : dishes.length}</small>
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
        {status === "ready" && groups.map((g) => (
          <section key={g.name}>
            <h2>{g.name}</h2>
            {g.list.length ? (
              <ul className="dishes">
                {g.list.map((d) => <DishRow d={d} onOpen={show} key={d.id} />)}
              </ul>
            ) : (
              <p className="empty">Mục này chưa có món nào.</p>
            )}
          </section>
        ))}
        {shop.phone && (
          <div className="order">
            <p>Muốn hỏi quán còn món không?</p>
            <Button type="primary" size="large" icon={<PhoneOutlined />} href={shop.tel}>
              Gọi {shop.phone}
            </Button>
          </div>
        )}
      </div>
      {lightbox}
    </>
  );
};

export default Menu;
