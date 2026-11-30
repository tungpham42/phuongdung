import React from "react";
import { useOpenNow } from "../shop";

const OpenBadge: React.FC = () => {
  const { open, label } = useOpenNow();
  return <span className={"open-badge" + (open ? " is-open" : "")}>{label}</span>;
};

export default OpenBadge;
