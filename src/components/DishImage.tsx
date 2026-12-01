import React, { useState } from "react";
import { Dish } from "../data";
import DishArt from "./DishArt";

/** Tranh minh hoạ nằm dưới; ảnh chụp chỉ phủ lên khi tải thành công. */
const DishImage: React.FC<{ dish: Dish }> = ({ dish }) => {
  const [state, setState] = useState<"loading" | "ok" | "failed">("loading");
  return (
    <div className={"dish-pic" + (state === "ok" ? " has-photo" : "")}>
      <DishArt dish={dish} />
      {dish.image && state !== "failed" && (
        <img
          src={dish.image}
          alt={dish.name}
          onLoad={() => setState("ok")}
          onError={() => setState("failed")}
        />
      )}
    </div>
  );
};

export default DishImage;
