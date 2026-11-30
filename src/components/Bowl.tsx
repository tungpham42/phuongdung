import React from "react";

export type Topping = "bun" | "gio" | "bap" | "cha" | "huyet" | "rau";

export const ALL_TOPPINGS: Topping[] = ["bun", "gio", "bap", "cha", "huyet", "rau"];

interface Props {
  toppings?: Topping[];
  active?: Topping | null;
  onPick?: (t: Topping) => void;
  title: string;
  className?: string;
}

const noodles = [
  "M112 214c38-62 96 8 142-34s78-6 94 20",
  "M104 238c50-48 84 34 146-8s74 4 112-14",
  "M118 268c34-40 100 30 142-6s66 18 90-2",
  "M140 292c40-26 70 28 118 4s46 0 68-4",
  "M130 190c30-48 82-20 116-56s74 2 88 34",
  "M108 256c20-56 70-40 104-68s90-20 142 22",
  "M160 314c28-22 68 6 94-8",
  "M152 152c40-30 66 14 104-12s48 4 60 14",
];

/** Tô bún nhìn từ trên xuống, vẽ bằng SVG. */
const Bowl: React.FC<Props> = ({
  toppings = ALL_TOPPINGS,
  active = null,
  onPick,
  title,
  className,
}) => {
  const part = (key: Topping, children: React.ReactNode) =>
    toppings.includes(key) && (
      <g
        className={
          "topping" +
          (active === key ? " is-active" : "") +
          (active && active !== key ? " is-dim" : "")
        }
        onClick={onPick ? () => onPick(key) : undefined}
      >
        {children}
      </g>
    );

  return (
    <svg
      viewBox="0 0 460 460"
      role="img"
      aria-label={title}
      className={"bowl" + (onPick ? " bowl--live" : "") + (className ? " " + className : "")}
    >
      {/* Tô sứ viền lam */}
      <circle cx="230" cy="230" r="222" fill="#fffaf0" />
      <circle cx="230" cy="230" r="209" fill="none" stroke="#1f4e8c" strokeWidth="5" />
      <circle cx="230" cy="230" r="197" fill="none" stroke="#1f4e8c" strokeWidth="9" strokeDasharray="3 13" strokeLinecap="round" />
      <circle cx="230" cy="230" r="183" fill="#e9dcc6" />
      {/* Nước lèo */}
      <circle cx="230" cy="232" r="172" fill="#d9480f" />
      <circle cx="222" cy="222" r="140" fill="#ee6a12" />
      <circle cx="210" cy="208" r="96" fill="#f5861f" />
      {[[92,190,9],[118,314,6],[348,150,11],[366,276,7],[200,374,10],[270,86,8],[160,106,5],[318,352,6],[84,262,4],[300,114,4]].map(([x,y,r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#b3200f" opacity="0.85" />
          <circle cx={x - r / 3} cy={y - r / 3} r={r / 3.5} fill="#ffd9a0" />
        </g>
      ))}

      {part("bun", noodles.map((d) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke="#d9b98a" strokeWidth="13" />
          <path d={d} stroke="#fff6e3" strokeWidth="9" />
        </g>
      )))}

      {part("gio",
        <g transform="translate(152 168)">
          <circle r="58" fill="#c98a5e" />
          <circle r="49" fill="#f4d2b4" />
          <circle r="38" fill="#d8735a" />
          <path d="M-30-12C-8-26 18-20 30-2M-28 18C-6 30 20 24 30 12" fill="none" stroke="#f4d2b4" strokeWidth="6" strokeLinecap="round" />
          <circle r="13" fill="#fff3da" stroke="#b98a55" strokeWidth="5" />
        </g>
      )}

      {part("bap",
        <g>
          {[[262,128,-18],[292,166,8],[300,212,32]].map(([x,y,a]) => (
            <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}>
              <ellipse rx="56" ry="30" fill="#5e1d12" />
              <ellipse rx="49" ry="24" fill="#97402a" />
              <path d="M-34-6C-14 6 8-14 34-2M-24 12C-6 4 10 16 26 8M-6-16C2-8 14-14 20-12" fill="none" stroke="#e9b48c" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}

      {part("cha",
        <g>
          {[[300,292,32],[250,322,29],[346,254,24]].map(([x,y,r]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r} fill="#c4560c" />
              <circle cx={x - 3} cy={y - 4} r={r - 6} fill="#f59a2c" />
              <path d={`M${x - 14} ${y - 2}l7-8M${x + 2} ${y + 10}l9-6M${x + 4} ${y - 14}l8 5`} stroke="#fff0c2" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}

      {part("huyet",
        <g>
          {[[128,262,-14],[158,306,20]].map(([x,y,a]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
              <rect x="-27" y="-27" width="54" height="54" rx="12" fill="#3d0b0d" />
              <rect x="-21" y="-21" width="36" height="30" rx="8" fill="#641519" />
              <circle cx="-9" cy="-10" r="4" fill="#a9545a" />
            </g>
          ))}
        </g>
      )}

      {part("rau",
        <g>
          {[[205,252,-30],[228,236,25],[196,224,-80],[238,264,70],[345,196,-40],[118,128,-55],[226,190,10]].map(([x,y,a]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M-26 0C-12-20 14-18 28 0C12 18-12 20-26 0Z" fill="#3f7a24" />
              <path d="M-22 0H22" stroke="#a8d46f" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ))}
          {[[186,282],[262,222],[214,138],[333,325],[100,222]].map(([x,y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="13" fill="#d7190f" />
              <circle cx={x} cy={y} r="7" fill="#ff7a52" />
              <circle cx={x - 2} cy={y - 1} r="2" fill="#ffe9a8" />
              <circle cx={x + 3} cy={y + 2} r="2" fill="#ffe9a8" />
            </g>
          ))}
          {[[254,184],[175,240],[280,260],[188,128],[330,230],[225,296]].map(([x,y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="none" stroke="#b9e27c" strokeWidth="4" />
          ))}
        </g>
      )}
    </svg>
  );
};

export default Bowl;
