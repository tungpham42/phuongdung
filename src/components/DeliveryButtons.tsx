import React from "react";
import { Button } from "antd";
import { ShoppingOutlined } from "@ant-design/icons";
import { useShop } from "../siteData";

/** One order button per delivery app saved in the admin panel. */
const DeliveryButtons: React.FC<{ className: string }> = ({ className }) => {
  const { delivery } = useShop();
  return (
    <>
      {delivery.map((d) => (
        <Button
          key={d.kind}
          size="large"
          className={className}
          icon={<ShoppingOutlined />}
          href={d.url}
          target="_blank"
          rel="noreferrer"
        >
          Đặt qua {d.label}
        </Button>
      ))}
    </>
  );
};

export default DeliveryButtons;
