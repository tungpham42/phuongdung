import React from "react";
import { Dish } from "../data";
import Bowl from "./Bowl";

const Plate: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <svg viewBox="0 0 460 460" role="img" aria-label={title} className="bowl">
    {children}
  </svg>
);

const Glass: React.FC<{ title: string }> = ({ title }) => (
  <Plate title={title}>
    <circle cx="230" cy="230" r="222" fill="#fffaf0" />
    <circle cx="230" cy="230" r="194" fill="#dfeee9" />
    <circle cx="230" cy="230" r="172" fill="#b8660a" />
    <circle cx="222" cy="220" r="146" fill="#f2a51d" />
    {[
      [165, 170, -20],
      [285, 200, 25],
      [215, 295, 48],
    ].map(([x, y, a]) => (
      <rect
        key={x}
        x={x - 38}
        y={y - 38}
        width="76"
        height="76"
        rx="18"
        transform={`rotate(${a} ${x} ${y})`}
        fill="#fff"
        opacity="0.38"
        stroke="#fff"
        strokeWidth="4"
      />
    ))}
    {[
      [300, 300, 46],
      [150, 270, 34],
      [250, 135, 30],
    ].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#f28a0f" />
        <circle cx={x} cy={y} r={r - 7} fill="#ffd25a" />
        <path
          d={`M${x - r + 9} ${y}H${x + r - 9}M${x} ${y - r + 9}V${y + r - 9}`}
          stroke="#fff3c4"
          strokeWidth="4"
        />
      </g>
    ))}
  </Plate>
);

/** Tranh minh hoạ theo danh mục, hiện khi món chưa có ảnh chụp. */
const DishArt: React.FC<{ dish: Dish }> = ({ dish }) => {
  if (dish.category === "Ăn kèm")
    return (
      <Plate title={dish.name}>
        <circle cx="230" cy="230" r="222" fill="#fffaf0" />
        <circle
          cx="230"
          cy="230"
          r="190"
          fill="none"
          stroke="#1f4e8c"
          strokeWidth="7"
        />
        <path
          d="M80 250c50-140 220-170 300-40-30 150-230 180-300 40Z"
          fill="#3f7a24"
        />
        {[
          [180, 200, 64],
          [292, 226, 58],
          [206, 302, 54],
        ].map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} fill="#bd4f0a" />
            <circle cx={x - 5} cy={y - 7} r={r - 11} fill="#f59a2c" />
            <path
              d={`M${x - 28} ${y - 4}l14-16M${x + 4} ${y + 20}l18-12M${x + 8} ${y - 28}l16 10`}
              stroke="#fff0c2"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        ))}
      </Plate>
    );
  if (dish.category === "Đồ uống")
    return <Glass title={dish.name} />;
  return <Bowl title={dish.name} />;
};

export default DishArt;
