import React from "react";
import { Button } from "antd";
import {
  ArrowDownOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ReadOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { formatVND } from "../data";
import { useDishes, useShop, useVnHour } from "../siteData";
import Bowl from "../components/Bowl";
import DeliveryButtons from "../components/DeliveryButtons";
import DishImage from "../components/DishImage";
import { useDishLightbox } from "../components/DishLightbox";
import LoadState from "../components/LoadState";
import OpenBadge from "../components/OpenBadge";
import "./About.css";

/** Giờ bếp bắt đầu đỏ lửa. */
const PREP_HOUR = 3;
/** Số giờ hầm xương (trang chủ cũng nêu con số này). */
const SIMMER_HOURS = 8;

const journey = [
  {
    place: "Huế",
    title: "Bếp lửa gia đình",
    text: "Cô Phương Dung lớn lên bên bếp lửa của một gia đình gốc Huế.",
  },
  {
    place: "Sài Gòn",
    title: "Mang theo công thức",
    text: "Công thức bún bò truyền thống theo cô vào Sài Gòn.",
  },
  {
    place: "Tô bún hôm nay",
    title: "Giữ trọn vị cố đô",
    text: "Cay, ngọt và thơm cân bằng trong từng tô.",
  },
];

const flavors = [
  {
    taste: "Cay",
    from: "Sa tế",
    text: "Vị cay nồng làm ấm bụng ngay từ muỗng đầu tiên.",
    tone: "chili",
  },
  {
    taste: "Ngọt",
    from: "Xương hầm",
    text: `Xương bò và giò heo hầm ${SIMMER_HOURS} tiếng cho nước lèo ngọt sâu.`,
    tone: "sun",
  },
  {
    taste: "Thơm",
    from: "Sả",
    text: "Mùi sả dậy lên cùng làn khói khi tô bún vừa bưng ra.",
    tone: "leaf",
  },
  {
    taste: "Đậm",
    from: "Mắm ruốc Huế",
    text: "Thứ gia vị làm nên cái hồn rất Huế của nồi nước lèo.",
    tone: "ruoc",
  },
];

const About: React.FC = () => {
  const shop = useShop();
  const { openHour, closeHour } = shop;
  const { data: dishes, status, retry } = useDishes();
  const { show, lightbox } = useDishLightbox();
  const hour = useVnHour();

  const signatures = dishes.filter((d) => d.signature);
  // Ảnh lấy từ món đặc trưng (hoặc món đầu tiên có ảnh) trong thực đơn.
  const featured =
    signatures.find((d) => d.image) ?? dishes.find((d) => d.image);
  const prices = dishes
    .filter((d) => d.category === "Bún bò" && d.price > 0)
    .map((d) => d.price);

  const facts = [
    { value: `${PREP_HOUR}:00`, label: "bếp đỏ lửa" },
    { value: `${SIMMER_HOURS} giờ`, label: "hầm xương" },
    ...(openHour === null
      ? []
      : [{ value: `${openHour}–${closeHour}h`, label: "giờ bán" }]),
    ...(prices.length
      ? [{ value: formatVND(Math.min(...prices)), label: "một tô, giá từ" }]
      : []),
  ];

  // Chỉ đánh dấu "bây giờ" khi giờ bán nằm gọn trong ngày, sau giờ nhóm bếp.
  const ordered =
    openHour !== null &&
    closeHour !== null &&
    PREP_HOUR < openHour &&
    openHour < closeHour;
  const current = !ordered || hour === null
    ? -1
    : hour >= PREP_HOUR && hour < openHour!
      ? 0
      : hour >= openHour! && hour < closeHour!
        ? 1
        : 2;

  const day = [
    {
      time: `${PREP_HOUR}:00`,
      title: "Nhóm bếp",
      text: "Ninh xương, giò heo và nấu sa tế.",
    },
    ...(openHour === null
      ? []
      : [
          {
            time: `${openHour}:00`,
            title: "Mở quán",
            text: "Phục vụ những tô bún nóng hổi.",
          },
          {
            time: `${closeHour}:00`,
            title: "Nghỉ bán",
            text: "Hết nước lèo là nghỉ, hẹn gặp lại ngày mai.",
          },
        ]),
  ];

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div>
            <OpenBadge />
            <h1>Đầu bếp Phương Dung</h1>
            <p className="about-hero__tagline">
              Mang hương bếp Huế vào giữa Sài Gòn
            </p>
            <p className="about-hero__lead">
              Mỗi tô bún là sự cân bằng giữa vị cay của sa tế, ngọt của xương
              hầm và thơm của sả.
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
              <Button
                size="large"
                className="btn-ghost"
                icon={<ArrowDownOutlined />}
                onClick={() =>
                  document.getElementById("chuyen-bep")?.scrollIntoView()
                }
              >
                Nghe chuyện bếp
              </Button>
            </div>
          </div>

          <figure className="about-hero__plate">
            <div className="about-hero__ring" aria-hidden="true" />
            <div className="steam" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            {featured ? (
              <DishImage dish={featured} key={featured.id} />
            ) : (
              <Bowl title="Tô bún bò Huế" />
            )}
            {flavors.slice(0, 3).map((f) => (
              <span className="about-hero__tag" key={f.from} aria-hidden="true">
                {f.from}
              </span>
            ))}
            {featured && (
              <figcaption>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => show(featured)}
                >
                  {featured.name} · <strong>{formatVND(featured.price)}</strong>
                </button>
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <div className="facts">
        <dl className="container facts__row">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="container section" id="chuyen-bep">
        <h2>Từ bếp Huế đến tô bún hôm nay</h2>
        <ol className="journey">
          {journey.map((j) => (
            <li key={j.place}>
              <span className="journey__place">{j.place}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flavors">
        <div className="container section">
          <h2>Bốn vị trong một tô</h2>
          <ul className="flavors__grid">
            {flavors.map((f) => (
              <li key={f.taste} className={`flavor flavor--${f.tone}`}>
                <p className="flavor__taste">{f.taste}</p>
                <h3>{f.from}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <h2>Một ngày bên nồi nước lèo</h2>
        <ol className="day">
          {day.map((s, i) => (
            <li
              key={s.title}
              className={i === current ? "is-now" : undefined}
              aria-current={i === current ? "time" : undefined}
            >
              {i === current && <span className="day__now">Bây giờ</span>}
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {(status !== "ready" || signatures.length > 0) && (
        <section className="container section about-picks">
          <h2>Lần đầu ghé quán? Thử ngay</h2>
          <LoadState
            status={status}
            retry={retry}
            error="Chưa tải được các món đặc trưng."
          />
          <ul className="about-picks__grid">
            {signatures.map((d) => (
              <li key={d.id}>
                <DishImage dish={d} />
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
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container about-end">
        <div className="about-cta">
          <div>
            <h2>Nồi nước lèo đang đợi bạn</h2>
            {shop.hours && (
              <p>
                <strong>{shop.hours}</strong>
              </p>
            )}
            {shop.address && <p>{shop.address}</p>}
            <p className="about-cta__note">
              Hết nước lèo là nghỉ, nên đi sớm nhé!
            </p>
          </div>
          <div className="actions">
            {shop.address && (
              <Button
                size="large"
                className="btn-sun"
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
                className="btn-ghost"
                icon={<PhoneOutlined />}
                href={shop.tel}
              >
                Gọi {shop.phone}
              </Button>
            )}
            <DeliveryButtons className="btn-ghost" />
            <Link to="/thuc-don">
              <Button
                size="large"
                className="btn-ghost"
                icon={<ReadOutlined />}
              >
                Xem thực đơn
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
};

export default About;
