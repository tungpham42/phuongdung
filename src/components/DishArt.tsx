import React from "react";
import { Dish } from "../data";
import Bowl, { Topping } from "./Bowl";

const bowls: Record<number, Topping[]> = {
  1: ["bun", "gio", "bap", "cha", "huyet", "rau"],
  2: ["bun", "bap", "rau"],
  3: ["bun", "gio", "rau"],
  4: ["bun", "bap", "rau"],
};

const Plate: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <svg viewBox="0 0 460 460" role="img" aria-label={title} className="bowl">
    {children}
  </svg>
);

const Glass: React.FC<{
  title: string;
  drink: string;
  deep: string;
  fruit?: boolean;
}> = ({ title, drink, deep, fruit }) => (
  <Plate title={title}>
    <circle cx="230" cy="230" r="222" fill="#fffaf0" />
    <circle cx="230" cy="230" r="194" fill="#dfeee9" />
    <circle cx="230" cy="230" r="172" fill={deep} />
    <circle cx="222" cy="220" r="146" fill={drink} />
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
    {fruit
      ? [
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
        ))
      : [
          [292, 290, -35],
          [150, 260, 40],
          [260, 140, 5],
        ].map(([x, y, a]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) rotate(${a})`}
            d="M-46 0C-20-34 24-30 50 0C22 30-20 34-46 0Z"
            fill="#4c7f2b"
          />
        ))}
  </Plate>
);

/** Tranh minh hoạ cho từng món, hiện khi chưa có ảnh chụp. */
const DishArt: React.FC<{ dish: Dish }> = ({ dish }) => {
  if (bowls[dish.id])
    return <Bowl toppings={bowls[dish.id]} title={dish.name} />;
  if (dish.id === 5)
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
  if (dish.id === 6)
    return (
      <Plate title={dish.name}>
        <circle cx="230" cy="230" r="222" fill="#7a2415" />
        {[
          [230, 100],
          [343, 165],
          [343, 295],
          [230, 360],
          [117, 295],
          [117, 165],
          [230, 230],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="62" fill="#fffaf0" />
            <circle cx={x} cy={y} r="49" fill="#f1e7d2" />
            <circle cx={x} cy={y} r="25" fill="#ee7b2b" />
            <path
              d={`M${x - 12} ${y - 6}l9 6M${x + 5} ${y + 9}l10-5M${x - 5} ${y + 13}l4-8`}
              stroke="#ffd08a"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={x + 8} cy={y - 10} r="7" fill="#4f8a2a" />
          </g>
        ))}
      </Plate>
    );
  if (dish.id === 7)
    return <Glass title={dish.name} drink="#f2a51d" deep="#b8660a" fruit />;
  if (dish.id === 8)
    return <Glass title={dish.name} drink="#7a3313" deep="#3f1606" />;
  return <Bowl title={dish.name} />;
};

export default DishArt;
