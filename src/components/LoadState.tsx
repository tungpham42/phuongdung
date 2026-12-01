import React from "react";
import { Button, Spin } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { Status } from "../siteData";

interface Props {
  status: Status;
  error: string;
  retry: () => void;
}

/** Loading spinner or error message with retry; renders nothing once ready. */
const LoadState: React.FC<Props> = ({ status, error, retry }) => {
  if (status === "ready") return null;
  if (status === "loading")
    return (
      <div className="load-state" role="status" aria-label="Đang tải">
        <Spin size="large" />
      </div>
    );
  return (
    <div className="load-state empty" role="alert">
      <p>{error}</p>
      <Button type="primary" icon={<ReloadOutlined />} onClick={retry}>Thử lại</Button>
    </div>
  );
};

export default LoadState;
