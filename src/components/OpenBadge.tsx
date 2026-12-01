import React from "react";
import { useOpenNow } from "../siteData";

const OpenBadge: React.FC = () => {
  const status = useOpenNow();
  if (!status) return null;
  return <span className={"open-badge" + (status.open ? " is-open" : "")}>{status.label}</span>;
};

export default OpenBadge;
