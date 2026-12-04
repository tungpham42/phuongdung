import React from "react";
import {
  ClockCircleOutlined,
  EnvironmentOutlined,
  FacebookOutlined,
  InstagramOutlined,
  MailOutlined,
  MessageOutlined,
  PhoneOutlined,
  ShoppingOutlined,
  TikTokOutlined,
} from "@ant-design/icons";
import { useShop } from "../siteData";
import { SocialKind } from "../shop";

const socialIcons: Record<SocialKind, React.ReactNode> = {
  zalo: <MessageOutlined />,
  facebook: <FacebookOutlined />,
  instagram: <InstagramOutlined />,
  tiktok: <TikTokOutlined />,
};

/** Every contact detail saved in the admin panel; empty fields are skipped. */
const ContactList: React.FC = () => {
  const shop = useShop();
  return (
    <ul className="contacts">
      {shop.address && (
        <li>
          <EnvironmentOutlined />
          <a href={shop.map} target="_blank" rel="noreferrer">{shop.address}</a>
        </li>
      )}
      {shop.phone && (
        <li>
          <PhoneOutlined />
          <a href={shop.tel}>{shop.phone}</a>
        </li>
      )}
      {shop.hours && (
        <li>
          <ClockCircleOutlined />
          {shop.hours}
        </li>
      )}
      {shop.email && (
        <li>
          <MailOutlined />
          <a href={`mailto:${shop.email}`}>{shop.email}</a>
        </li>
      )}
      {shop.delivery.map((d) => (
        <li key={d.kind}>
          <ShoppingOutlined />
          <a href={d.url} target="_blank" rel="noreferrer">{d.label}</a>
        </li>
      ))}
      {shop.socials.map((s) => (
        <li key={s.kind}>
          {socialIcons[s.kind]}
          <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
        </li>
      ))}
    </ul>
  );
};

export default ContactList;
