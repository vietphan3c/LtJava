import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // helper: normalize various shapes to an array of orders
  const normalizeOrders = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) {
      // Case A: already an array of orders
      if (data.length > 0 && (data[0]?.orderId || data[0]?.id || data[0]?.status || data[0]?.items || data[0]?.orderItems)) {
        return data;
      }
      // Case B: backend returns an array of order items (not orders)
      if (data.length > 0 && (data[0]?.product || data[0]?.productId || data[0]?.quantity)) {
        return [
          {
            id: data[0].orderId || data[0].id || "RECENT",
            createdAt: new Date().toISOString(),
            status: data[0].status || "Đang xử lý",
            items: data,
          },
        ];
      }
      return [];
    }
    // Single object
    return [data];
  };

  // helper: get created date from various possible fields
  const getCreated = (o) => {
    const raw = o?.createdAt || o?.orderDate || o?.date || o?.created || o?.timestamp;
    const d = raw ? new Date(raw) : new Date();
    return d;
  };

  const formatDateTime = (d) =>
    new Date(d).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        let email = "";
        const raw = localStorage.getItem("user");
        if (raw) {
          try {
            const u = JSON.parse(raw);
            email = u?.email || u?.userEmail || "";
          } catch {}
        }

        // Fallback to lastOrder if no email
        if (!email) {
          const last = localStorage.getItem("lastOrder");
          if (last) setOrders([JSON.parse(last)]);
          setLoading(false);
          return;
        }

        const authToken = localStorage.getItem("authToken") || localStorage.getItem("token");
        const url = `http://localhost:8080/api/public/users/${encodeURIComponent(email)}/orders`;
        const res = await axios.get(url, {
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        });

        const normalized = normalizeOrders(res.data);
        // De-duplicate by id (stable)
        const unique = [];
        const seen = new Set();
        normalized.forEach((o) => {
          const key = o.id || o.orderId || "_";
          if (!seen.has(key)) {
            seen.add(key);
            unique.push(o);
          }
        });
        if (unique.length > 0) setOrders(unique);
        else {
          const last = localStorage.getItem("lastOrder");
          if (last) setOrders(normalizeOrders(JSON.parse(last)));
        }
      } catch (e) {
        setError("Không thể tải đơn hàng. Hiển thị đơn gần nhất.");
        const last = localStorage.getItem("lastOrder");
        if (last) setOrders(normalizeOrders(JSON.parse(last)));
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-2">Đang tải đơn hàng...</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container text-center py-5">
        <h5 className="text-muted mb-3">Bạn chưa có đơn hàng nào</h5>
        <Link to="/product" className="btn btn-warning">Tiếp tục mua sắm</Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="mb-4 fw-semibold">Đơn hàng của tôi</h3>
      {error && <div className="alert alert-warning">{error}</div>}

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th scope="col">Mã đơn</th>
              <th scope="col">Ngày</th>
              <th scope="col">Số lượng SP</th>
              <th scope="col">Tổng tiền</th>
              <th scope="col">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, idx) => {
              const items = o.items || o.orderItems || [];
              const total =
                o.total ||
                o.totalPrice ||
                items.reduce((s, it) => {
                  const unit =
                    it.lineTotal ||
                    it.total ||
                    (it.product?.specialPrice ?? it.product?.price ?? it.productPrice ?? it.price ?? 0) *
                      (it.quantity ?? 1);
                  return s + Number(unit || 0);
                }, 0);
              const id = o.id || o.orderId || `ORDER-${idx + 1}`;
              const created = getCreated(o);
              const status = o.status || o.orderStatus || "Đang xử lý";
              const itemsCount = items.reduce((s, it) => s + Number(it.quantity ?? it.qty ?? 1), 0);
              return (
                <tr key={id}>
                  <td>{id}</td>
                  <td>{formatDateTime(created)}</td>
                  <td>{itemsCount}</td>
                  <td className="fw-semibold text-danger">{Number(total).toLocaleString("vi-VN")} ₫</td>
                  <td><span className="badge bg-warning text-dark">{status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3">
        <Link to="/product" className="btn btn-outline-secondary">Mua thêm</Link>
      </div>
    </div>
  );
};

export default Orders;
