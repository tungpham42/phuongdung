import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => (
  <section className="page-head">
    <div className="container">
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn này không tồn tại.</p>
      <p>
        <Link to="/" className="text-link">Về trang chủ</Link>{" "}
        <Link to="/thuc-don" className="text-link">Xem thực đơn</Link>
      </p>
    </div>
  </section>
);

export default NotFound;
