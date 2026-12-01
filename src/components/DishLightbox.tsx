import React, { useCallback, useState } from "react";
import { StarFilled } from "@ant-design/icons";
import { Modal } from "antd";
import { Dish, formatVND } from "../data";
import DishImage from "./DishImage";

/** Cửa sổ phóng to ảnh và thông tin món. Trả về hàm mở và phần tử cần render. */
export const useDishLightbox = () => {
  // Giữ lại món khi đóng để nội dung không biến mất giữa hiệu ứng.
  const [{ dish, open }, setState] = useState<{ dish: Dish | null; open: boolean }>({ dish: null, open: false });
  const show = useCallback((d: Dish) => setState({ dish: d, open: true }), []);
  const close = () => setState((s) => ({ ...s, open: false }));

  const lightbox = (
    <Modal
      open={open}
      onCancel={close}
      footer={null}
      centered
      width={560}
      className="lightbox"
      title={dish?.name}
    >
      {dish && (
        <>
          <DishImage dish={dish} key={dish.id} />
          <div className="lightbox__line">
            <span className="price">{formatVND(dish.price)}</span>
            {dish.signature && <span className="mark mark--star"><StarFilled /> Đặc trưng</span>}
          </div>
          {dish.description && <p>{dish.description}</p>}
        </>
      )}
    </Modal>
  );

  return { show, lightbox };
};
