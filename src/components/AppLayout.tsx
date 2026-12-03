import React, { useEffect } from "react";
import {
  HomeOutlined,
  ReadOutlined,
  UserOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { applyJsonLd, applySeo } from "../seo";
import { useDishes, useShop, useShopResource } from "../siteData";
import ContactList from "./ContactList";
import LoadState from "./LoadState";
import OpenBadge from "./OpenBadge";

const links = [
  { to: "/", icon: <HomeOutlined />, label: "Trang chủ" },
  {
    to: "/thuc-don",
    icon: <ReadOutlined />,
    label: "Thực đơn",
  },
  {
    to: "/gioi-thieu",
    icon: <UserOutlined />,
    label: "Về Phương Dung",
  },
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
  const shop = useShop();
  const { status, retry } = useShopResource();
  const { data: dishes, status: dishStatus } = useDishes();
  // "Bún bò Huế Phương Dung" is shown on two lines; other names stay on one.
  const prefix = "Bún bò Huế ";
  const twoLines = shop.name.startsWith(prefix);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    applySeo(pathname, shop);
  }, [pathname, shop]);

  // Waits for real data so a failed read never replaces the build-time schema.
  useEffect(() => {
    if (status === "ready" && dishStatus === "ready") {
      applyJsonLd(pathname, shop, dishes);
    }
  }, [pathname, shop, dishes, status, dishStatus]);

  return (
    <>
      <a className="skip" href="#main">
        Bỏ qua điều hướng
      </a>
      <header className="site-header">
        <div className="container site-header__row">
          <NavLink to="/" className="brand" aria-label={`${shop.name}, về trang chủ`}>
            <span className="brand__mark" aria-hidden="true">
              🍜
            </span>
            <span className="brand__text">
              {twoLines && (
                <span className="brand__small">{prefix.trim()}</span>
              )}
              <span className="brand__name">
                {twoLines ? shop.name.slice(prefix.length) : shop.name}
              </span>
            </span>
          </NavLink>
          <Nav className="top-nav" />
          {shop.phone && (
            <a
              className="call"
              href={shop.tel}
              aria-label={`Gọi quán ${shop.phone}`}
            >
              <PhoneOutlined /> <span>{shop.phone}</span>
            </a>
          )}
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <p className="site-footer__brand">{shop.name}</p>
            <OpenBadge />
          </div>
          {status === "ready" ? (
            <ContactList />
          ) : (
            <LoadState
              status={status}
              retry={retry}
              error="Chưa tải được thông tin liên hệ."
            />
          )}
        </div>
        <p className="container site-footer__copy">
          © {new Date().getFullYear()} {shop.name}
        </p>
      </footer>

      <Nav className="tab-bar" />
    </>
  );
};

export default AppLayout;
