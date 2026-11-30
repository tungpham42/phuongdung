import React, { useState } from "react";
import { FALLBACK_IMAGE } from "../data";

interface Props {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

const DishImage: React.FC<Props> = ({ src, alt, className, style }) => {
  const [url, setUrl] = useState(src);
  return (
    <img
      src={url}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setUrl(FALLBACK_IMAGE)}
    />
  );
};

export default DishImage;
