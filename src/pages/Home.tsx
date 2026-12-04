import React, { useState } from "react";
import { Button } from "antd";
import {
  ClockCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ReadOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { formatVND } from "../data";
import { AREA } from "../shop";
import { useDishes, useOpenNow, useShop } from "../siteData";
import Bowl, { ALL_TOPPINGS, Topping } from "../components/Bowl";
import DeliveryButtons from "../components/DeliveryButtons";
import DishImage from "../components/DishImage";
import { useDishLightbox } from "../components/DishLightbox";
import LoadState from "../components/LoadState";
import OpenBadge from "../components/OpenBadge";

const toppingInfo: Record<Topping, { name: string; text: string }> = {
  bun: {
    name: "Bún",
    text: "Sợi bún trắng nằm dưới đáy tô, ngấm trọn nước lèo.",
  },
  gio: { name: "Giò heo", text: "Giò heo mềm sần sật, hầm cùng nồi nước lèo." },
  bap: { name: "Bắp bò", text: "Bắp bò thái lát, thịt chọn mới mỗi sáng." },
  cha: {
    name: "Chả cua",
    text: "Chả cua hấp thủ công, gọi thêm vào tô cũng được.",
  },
  huyet: { name: "Huyết", text: "Miếng huyết mềm, có sẵn trong tô đặc biệt." },
  rau: {
    name: "Sả, ớt, rau",
    text: "Sả thơm, sa tế cay nồng và rau sống tươi.",
  },
};

const ribbon = [
  "Sả thơm",
  "Mắm ruốc Huế",
  "Xương hầm 8 tiếng",
  "Sa tế cay nồng",
  "Giò heo",
  "Chả cua",
  "Rau sống mỗi sáng",
];

const features = [
  {
    icon: "🍲",
    title: "Nước lèo đậm đà",
    text: "Hầm xương bò, giò heo 8 tiếng cùng sả, mắm ruốc Huế.",
  },
  {
    icon: "📜",
    title: "Công thức gia truyền",
    text: "Bí quyết của cô Phương Dung, giữ trọn vị cố đô.",
  },
  {
    icon: "🥬",
    title: "Nguyên liệu tươi",
    text: "Thịt bò, giò heo, rau sống chọn mới mỗi sáng.",
  },
];

const Home: React.FC = () => {
  const [active, setActive] = useState<Topping | null>(null);
  const pick = (t: Topping) => setActive((cur) => (cur === t ? null : t));
  const shop = useShop();
  const openNow = useOpenNow();
  const { data: dishes, status, retry } = useDishes();
  const signatures = dishes.filter((d) => d.signature);
  const { show, lightbox } = useDishLightbox();
  const hasQuick = !!openNow || !!shop.address || !!shop.phone;

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <OpenBadge />
            <h1>{shop.name}</h1>
            <p className="hero__near">
              <a href="#tim-quan">Bún bò gần đây ở {AREA}</a>
            </p>
            <p className="hero__lead">
              Tô bún cay nồng, thơm mùi sả, được nấu bằng cả tâm huyết của đầu
              bếp Phương Dung.
            </p>
            <div className="actions">
              <Link to="/thuc-don">
                <Button
                  size="large"
                  className="btn-sun"
                  icon={<ReadOutlined />}
                >
                  Xem thực đơn
                </Button>
              </Link>
              {shop.phone && (
                <Button
                  size="large"
                  className="btn-ghost"
                  icon={<PhoneOutlined />}
                  href={shop.tel}
                >
                  Gọi quán
                </Button>
              )}
              <DeliveryButtons className="btn-ghost" />
            </div>
          </div>

          <div className="hero__bowl">
            <div className="steam" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <Bowl
              active={active}
              onPick={pick}
              title="Tô bún bò Huế đặc biệt nhìn từ trên xuống"
            />
          </div>

          <div className="picker">
            <p className="picker__hint" aria-live="polite">
              {active
                ? toppingInfo[active].text
                : "Trong tô đặc biệt có gì? Chạm vào từng món để xem."}
            </p>
            <div className="picker__chips">
              {ALL_TOPPINGS.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active === t}
                  onClick={() => pick(t)}
                >
                  {toppingInfo[t].name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {hasQuick && (
        <section className="container quick" aria-label="Thông tin nhanh">
          <div className="quick__card">
            {openNow && (
              <div className="quick__item">
                <span
                  className={"quick__icon" + (openNow.open ? " is-open" : "")}
                  aria-hidden="true"
                >
                  <ClockCircleOutlined />
                </span>
                <span>
                  <span className="quick__label">Hôm nay</span>
                  <span className="quick__value">{openNow.label}</span>
                </span>
              </div>
            )}
            {shop.address && (
              <a
                className="quick__item"
                href={shop.directions}
                target="_blank"
                rel="noreferrer"
              >
                <span className="quick__icon" aria-hidden="true">
                  <EnvironmentOutlined />
                </span>
                <span>
                  <span className="quick__label">Chỉ đường</span>
                  <span className="quick__value">{shop.address}</span>
                </span>
              </a>
            )}
            {shop.phone && (
              <a className="quick__item" href={shop.tel}>
                <span className="quick__icon" aria-hidden="true">
                  <PhoneOutlined />
                </span>
                <span>
                  <span className="quick__label">Hỏi quán còn món không?</span>
                  <span className="quick__value">{shop.phone}</span>
                </span>
              </a>
            )}
          </div>
        </section>
      )}

      <div className="ribbon-wrap" aria-hidden="true">
        <div className="ribbon">
          <div className="ribbon__track">
            {[0, 1].map((n) => (
              <ul key={n}>
                {ribbon.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {(status !== "ready" || signatures.length > 0) && (
        <section className="container section">
          <h2>Món nổi bật</h2>
          <LoadState
            status={status}
            retry={retry}
            error="Chưa tải được các món nổi bật."
          />
          <div className="signatures">
            {signatures.map((d) => (
              <div className="signature" key={d.id}>
                <DishImage dish={d} />
                <div>
                  <h3>
                    <button
                      type="button"
                      className="dish-open"
                      aria-haspopup="dialog"
                      onClick={() => show(d)}
                    >
                      {d.name}
                    </button>
                  </h3>
                  <p>{d.description}</p>
                  <span className="price">{formatVND(d.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="broth">
        <div className="container section">
          <h2>Vì sao tô bún này đậm vị</h2>
          <div className="broth__grid">
            {features.map((f) => (
              <div key={f.title}>
                <span className="broth__icon" aria-hidden="true">
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <Link to="/gioi-thieu" className="text-link">
            Chuyện của cô Phương Dung →
          </Link>
        </div>
      </section>

      <section className="container section visit" id="tim-quan">
        <div>
          <h2>Tìm bún bò gần đây?</h2>
          <p>
            Ghé {shop.name} ở khu {AREA} để thưởng thức tô bún bò Huế nóng hổi.
          </p>
          {shop.hours && <p className="visit__hours">{shop.hours}</p>}
          {shop.address && <address>{shop.address}</address>}
          <p className="note">Hết nước lèo là nghỉ, nên đi sớm nhé!</p>
        </div>
        <div className="actions">
          {shop.address && (
            <Button
              type="primary"
              className="btn-chili"
              size="large"
              icon={<EnvironmentOutlined />}
              href={shop.directions}
              target="_blank"
              rel="noreferrer"
            >
              Chỉ đường
            </Button>
          )}
          {shop.phone && (
            <Button
              size="large"
              className="btn-line"
              icon={<PhoneOutlined />}
              href={shop.tel}
            >
              {shop.phone}
            </Button>
          )}
          <DeliveryButtons className="btn-line" />
        </div>
        {shop.mapEmbed && (
          <iframe
            className="visit__map"
            src={shop.mapEmbed}
            title={`Bản đồ đường đến ${shop.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </section>
      {lightbox}
    </>
  );
};

export default Home;
