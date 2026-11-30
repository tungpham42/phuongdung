import React from "react";
import { Button, Card, Col, Row, Space, Tag, Typography } from "antd";
import {
  FireOutlined,
  HeartOutlined,
  CrownOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { HERO_IMAGE, dishes, formatVND } from "../data";
import DishImage from "../components/DishImage";

const { Title, Paragraph } = Typography;

const features = [
  {
    icon: <FireOutlined />,
    title: "Nước lèo đậm đà",
    text: "Hầm xương bò, giò heo 8 tiếng cùng sả, mắm ruốc Huế.",
  },
  {
    icon: <HeartOutlined />,
    title: "Công thức gia truyền",
    text: "Bí quyết của cô Phương Dung, giữ trọn vị cố đô.",
  },
  {
    icon: <CrownOutlined />,
    title: "Nguyên liệu tươi",
    text: "Thịt bò, giò heo, rau sống chọn mới mỗi sáng.",
  },
];

const Home: React.FC = () => (
  <>
    <div
      className="hero"
      style={{
        backgroundImage: `url(${HERO_IMAGE}), linear-gradient(135deg,#e67e22,#c0392b)`,
      }}
    >
      <div className="container">
        <Tag color="gold">Hương vị cố đô Huế</Tag>
        <Title style={{ color: "#fff", marginTop: 12 }}>
          Bún bò Huế Phương Dung
        </Title>
        <Paragraph style={{ color: "#fbe3d8", fontSize: 18, maxWidth: 520 }}>
          Tô bún cay nồng, thơm mùi sả, được nấu bằng cả tâm huyết của đầu bếp
          Phương Dung.
        </Paragraph>
        <Link to="/menu">
          <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
            Xem thực đơn
          </Button>
        </Link>
      </div>
    </div>

    <div className="container section">
      <Row gutter={[24, 24]}>
        {features.map((f) => (
          <Col xs={24} md={8} key={f.title}>
            <Card
              bordered={false}
              style={{ textAlign: "center", height: "100%" }}
            >
              <div style={{ fontSize: 36, color: "#c0392b" }}>{f.icon}</div>
              <Title level={4}>{f.title}</Title>
              <Paragraph type="secondary">{f.text}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>

    <div className="container section" style={{ paddingTop: 0 }}>
      <Title level={2} style={{ textAlign: "center" }}>
        Món nổi bật
      </Title>
      <Row gutter={[24, 24]}>
        {dishes
          .filter((d) => d.signature)
          .map((d) => (
            <Col xs={24} md={12} key={d.id}>
              <Card
                hoverable
                cover={
                  <DishImage src={d.image} alt={d.name} className="dish-img" />
                }
              >
                <Space
                  style={{ justifyContent: "space-between", width: "100%" }}
                >
                  <Title level={4} style={{ margin: 0 }}>
                    {d.name}
                  </Title>
                  <Title level={4} style={{ margin: 0, color: "#c0392b" }}>
                    {formatVND(d.price)}
                  </Title>
                </Space>
                <Paragraph type="secondary" style={{ marginTop: 8 }}>
                  {d.description}
                </Paragraph>
              </Card>
            </Col>
          ))}
      </Row>
    </div>
  </>
);

export default Home;
