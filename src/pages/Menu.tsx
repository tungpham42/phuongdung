import React, { useMemo, useState } from "react";
import { Card, Col, Row, Segmented, Tag, Typography } from "antd";
import { FireFilled, StarFilled } from "@ant-design/icons";
import { Category, dishes, formatVND } from "../data";
import DishImage from "../components/DishImage";

const { Title, Paragraph, Text } = Typography;
type Filter = "Tất cả" | Category;

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<Filter>("Tất cả");
  const list = useMemo(
    () =>
      filter === "Tất cả"
        ? dishes
        : dishes.filter((d) => d.category === filter),
    [filter],
  );

  return (
    <div className="container section">
      <Title level={2} style={{ textAlign: "center" }}>
        Thực đơn
      </Title>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <Segmented<Filter>
          size="large"
          value={filter}
          onChange={setFilter}
          options={["Tất cả", "Bún bò", "Ăn kèm", "Đồ uống"]}
        />
      </div>
      <Row gutter={[24, 24]}>
        {list.map((d) => (
          <Col xs={24} sm={12} lg={6} key={d.id}>
            <Card
              hoverable
              style={{ height: "100%" }}
              cover={
                <DishImage src={d.image} alt={d.name} className="dish-img" />
              }
            >
              <Title level={5} style={{ marginTop: 0 }}>
                {d.name}
              </Title>
              <div style={{ marginBottom: 8 }}>
                {d.signature && (
                  <Tag color="gold" icon={<StarFilled />}>
                    Đặc trưng
                  </Tag>
                )}
                {d.spicy && (
                  <Tag color="red" icon={<FireFilled />}>
                    Cay
                  </Tag>
                )}
              </div>
              <Paragraph type="secondary" style={{ minHeight: 66 }}>
                {d.description}
              </Paragraph>
              <Text strong style={{ color: "#c0392b", fontSize: 18 }}>
                {formatVND(d.price)}
              </Text>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Menu;
