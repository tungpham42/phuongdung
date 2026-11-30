import React from "react";
import { FireFilled, StarFilled, PhoneOutlined } from "@ant-design/icons";
import { Button, Switch } from "antd";
import { useSearchParams } from "react-router-dom";
import { Category, Dish, dishes, formatVND } from "../data";
import { SHOP } from "../shop";
import DishImage from "../components/DishImage";

const categories: Category[] = ["Bún bò", "Ăn kèm", "Đồ uống"];

const DishRow: React.FC<{ d: Dish }> = ({ d }) => (
  <li className="dish">
    <DishImage dish={d} />
    <div className="dish__body">
      <div className="dish__line">
        <h3>{d.name}</h3>
        <span className="dish__leader" aria-hidden="true" />
        <span className="price">{formatVND(d.price)}</span>
      </div>
      <p>{d.description}</p>
      {(d.signature || d.spicy) && (
        <div className="marks">
          {d.signature && <span className="mark mark--star"><StarFilled /> Đặc trưng</span>}
          {d.spicy && <span className="mark mark--hot"><FireFilled /> Cay</span>}
        </div>
      )}
    </div>
  </li>
);

const Menu: React.FC = () => {
  // Bộ lọc nằm trên URL để chia sẻ được và giữ nguyên khi tải lại trang.
  const [params, setParams] = useSearchParams();
  const filter = categories.find((c) => c === params.get("loai"));
  const mild = params.get("cay") === "khong";

  const update = (key: string, value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const visible = dishes.filter((d) => !mild || !d.spicy);
  const groups = (filter ? [filter] : categories).map((c) => ({
    name: c,
    list: visible.filter((d) => d.category === c),
  }));

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Thực đơn</h1>
          <p>Nấu mới mỗi sáng, bán từ {SHOP.openHour}:00 đến {SHOP.closeHour}:00.</p>
        </div>
      </section>

      <div className="filters">
        <div className="container filters__row">
          <div className="filters__tabs" role="group" aria-label="Loại món">
            {[undefined, ...categories].map((c) => (
              <button key={c ?? "all"} type="button" aria-pressed={filter === c} onClick={() => update("loai", c)}>
                {c ?? "Tất cả"}
                <small>{c ? visible.filter((d) => d.category === c).length : visible.length}</small>
              </button>
            ))}
          </div>
          <label className="filters__mild">
            <Switch checked={mild} onChange={(on) => update("cay", on ? "khong" : undefined)} />
            Chỉ món không cay
          </label>
        </div>
      </div>

      <div className="container section menu">
        {groups.map((g) => (
          <section key={g.name}>
            <h2>{g.name}</h2>
            {g.list.length ? (
              <ul className="dishes">
                {g.list.map((d) => <DishRow d={d} key={d.id} />)}
              </ul>
            ) : (
              <p className="empty">
                Các món trong mục này đều cay. Tắt “Chỉ món không cay” để xem.
              </p>
            )}
          </section>
        ))}
        <div className="order">
          <p>Muốn hỏi quán còn món không?</p>
          <Button type="primary" size="large" icon={<PhoneOutlined />} href={SHOP.tel}>
            Gọi {SHOP.phone}
          </Button>
        </div>
      </div>
    </>
  );
};

export default Menu;
