import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Success = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("lastOrder");
      if (raw) setOrder(JSON.parse(raw));
    } catch {}
  }, []);

  return (
    <div className="container text-center mt-5">
      <div className="card shadow p-5">
        <h2 className="text-success mb-3">🎉 Thanh toán thành công!</h2>
        <p className="text-muted mb-4">
          Cảm ơn bạn đã mua hàng. Chúng tôi sẽ sớm giao hàng đến bạn.
        </p>
        {order && (
          <div className="mb-4">
            <div className="small text-muted">Mã đơn hàng</div>
            <div className="fw-semibold">
              {order.id || order.orderId || "-"}
            </div>
          </div>
        )}
        <div className="d-flex justify-content-center gap-2">
          <Link to="/orders" className="btn btn-warning">
            Xem đơn hàng của tôi
          </Link>
          <button className="btn btn-outline-primary" onClick={() => navigate("/")}>
            Về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
