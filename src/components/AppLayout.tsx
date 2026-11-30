import React, { useEffect } from "react";
import {
  HomeOutlined,
  ReadOutlined,
  UserOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { SHOP } from "../shop";
import OpenBadge from "./OpenBadge";

const links = [
  { to: "/", icon: <HomeOutlined />, label: "Trang chủ", title: SHOP.name },
  { to: "/menu", icon: <ReadOutlined />, label: "Thực đơn", title: `Thực đơn | ${SHOP.name}` },
  { to: "/about", icon: <UserOutlined />, label: "Về Phương Dung", title: `Về Phương Dung | ${SHOP.name}` },
];

const Nav: React.FC<{ className: string }> = ({ className }) => (
  <nav className={className} aria-label="Điều hướng chính">
    {links.map((l) => (
      <NavLink key={l.to} to={l.to} end>
        {l.icon}
        <span>{l.label}</span>
      </NavLink>
    ))}
  </nav>
);

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = links.find((l) => l.to === pathname)?.title ?? SHOP.name;
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__row">
          <NavLink to="/" className="brand">
            <span className="brand__small">Bún bò Huế</span>
            <span className="brand__name">Phương Dung</span>
          </NavLink>
          <Nav className="top-nav" />
          <a className="call" href={SHOP.tel} aria-label={`Gọi quán ${SHOP.phone}`}>
            <PhoneOutlined /> <span>{SHOP.phone}</span>
          </a>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <p className="site-footer__brand">Bún bò Huế Phương Dung</p>
            <OpenBadge />
          </div>
          <ul>
            <li>
              <EnvironmentOutlined />
              <a href={SHOP.map} target="_blank" rel="noreferrer">{SHOP.address}</a>
            </li>
            <li>
              <PhoneOutlined />
              <a href={SHOP.tel}>{SHOP.phone}</a>
            </li>
            <li>
              <ClockCircleOutlined />
              {SHOP.hours}
            </li>
          </ul>
        </div>
        <p className="container site-footer__copy">© 2026 Bún bò Huế Phương Dung</p>
      </footer>

      <Nav className="tab-bar" />
    </>
  );
};

export default AppLayout;
