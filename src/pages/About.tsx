import React from "react";
import { Col, Row, Timeline, Typography } from "antd";
import {
  CoffeeOutlined,
  ExperimentOutlined,
  SmileOutlined,
} from "@ant-design/icons";
import { CHEF_IMAGE } from "../data";
import DishImage from "../components/DishImage";

const { Title, Paragraph } = Typography;

const About: React.FC = () => (
  <div className="container section">
    <Row gutter={[40, 24]} align="middle">
      <Col xs={24} md={11}>
        <DishImage
          src={CHEF_IMAGE}
          alt="Bún bò Huế Phương Dung"
          style={{
            width: "100%",
            borderRadius: 12,
            maxHeight: 420,
            objectFit: "cover",
          }}
        />
      </Col>
      <Col xs={24} md={13}>
        <Title level={2}>Đầu bếp Phương Dung</Title>
        <Paragraph>
          Lớn lên bên bếp lửa của gia đình gốc Huế, cô Phương Dung mang theo
          công thức bún bò truyền thống vào Sài Gòn. Mỗi tô bún là sự cân bằng
          giữa vị cay của sa tế, ngọt của xương hầm và thơm của sả.
        </Paragraph>
        <Timeline
          items={[
            {
              dot: <ExperimentOutlined />,
              children: "3:00 sáng – ninh xương, giò heo và nấu sa tế.",
            },
            {
              dot: <CoffeeOutlined />,
              children: "6:00 sáng – mở quán, phục vụ những tô bún nóng hổi.",
            },
            {
              dot: <SmileOutlined />,
              children: "14:00 – hết nước lèo là nghỉ, hẹn gặp lại ngày mai.",
            },
          ]}
        />
      </Col>
    </Row>
  </div>
);

export default About;
