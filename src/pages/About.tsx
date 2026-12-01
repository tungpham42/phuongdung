import React, { useState } from "react";
import { Button } from "antd";
import { ReadOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useDishes, useShop } from "../siteData";
import Bowl from "../components/Bowl";

const About: React.FC = () => {
  const [photo, setPhoto] = useState(false);
  const { openHour, closeHour } = useShop();
  const { data: dishes } = useDishes();
  // Ảnh lấy từ món đặc trưng (hoặc món đầu tiên có ảnh) trong thực đơn.
  const featured = dishes.find((d) => d.signature && d.image) ?? dishes.find((d) => d.image);

  const day = [
    { time: "3:00", title: "Nhóm bếp", text: "Ninh xương, giò heo và nấu sa tế." },
    ...(openHour === null
      ? []
      : [
          { time: `${openHour}:00`, title: "Mở quán", text: "Phục vụ những tô bún nóng hổi." },
          { time: `${closeHour}:00`, title: "Nghỉ bán", text: "Hết nước lèo là nghỉ, hẹn gặp lại ngày mai." },
        ]),
  ];

  return (
    <>
      <section className="page-head">
        <div className="container story">
          <div>
            <h1>Đầu bếp Phương Dung</h1>
            <p>
              Lớn lên bên bếp lửa của gia đình gốc Huế, cô Phương Dung mang theo
              công thức bún bò truyền thống vào Sài Gòn.
            </p>
            <p>
              Mỗi tô bún là sự cân bằng giữa vị cay của sa tế, ngọt của xương hầm
              và thơm của sả.
            </p>
          </div>
          <div className={"portrait" + (photo ? " has-photo" : "")}>
            <Bowl title="Tô bún bò Huế" />
            {featured && (
              <img src={featured.image} alt={featured.name} onLoad={() => setPhoto(true)} onError={(e) => (e.currentTarget.hidden = true)} />
            )}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Một ngày bên nồi nước lèo</h2>
        <ol className="day">
          {day.map((s) => (
            <li key={s.time}>
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="order">
          <p>Nồi nước lèo đã sẵn sàng.</p>
          <Link to="/menu">
            <Button type="primary" size="large" icon={<ReadOutlined />}>Xem thực đơn</Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
