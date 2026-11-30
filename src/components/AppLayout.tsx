import React from "react";
import { Layout, Menu, Typography, Space } from "antd";
import {
  HomeOutlined,
  ReadOutlined,
  UserOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { Link, Outlet, useLocation } from "react-router-dom";

const { Header, Content, Footer } = Layout;

const items = [
  { key: "/", icon: <HomeOutlined />, label: <Link to="/">Trang chủ</Link> },
  {
    key: "/menu",
    icon: <ReadOutlined />,
    label: <Link to="/menu">Thực đơn</Link>,
  },
  {
    key: "/about",
    icon: <UserOutlined />,
    label: <Link to="/about">Về Phương Dung</Link>,
  },
];

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <Layout style={{ minHeight: "100vh", background: "#fffaf5" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          background: "#fff",
          borderBottom: "1px solid #f0e0d6",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Typography.Title
          level={4}
          style={{
            margin: 0,
            marginRight: 32,
            color: "#c0392b",
            whiteSpace: "nowrap",
          }}
        >
          Bún bò Huế Phương Dung
        </Typography.Title>
        <Menu
          mode="horizontal"
          selectedKeys={[pathname]}
          items={items}
          style={{ flex: 1, minWidth: 0, borderBottom: "none" }}
        />
      </Header>
      <Content>
        <Outlet />
      </Content>
      <Footer
        style={{ background: "#3c0a05", color: "#f5d5c8", textAlign: "center" }}
      >
        <Space direction="vertical" size={4}>
          <span>
            <EnvironmentOutlined /> 123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh
          </span>
          <span>
            <PhoneOutlined /> 0900 123 456 &nbsp;|&nbsp; <ClockCircleOutlined />{" "}
            6:00 – 14:00 hằng ngày
          </span>
          <span>© 2026 Bún bò Huế Phương Dung</span>
        </Space>
      </Footer>
    </Layout>
  );
};

export default AppLayout;
