import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    note: "",
    province: "",
    district: "",
    ward: "",
  });
  const [discountCode, setDiscountCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) {
        const u = JSON.parse(raw);
        const email = u?.email || u?.userEmail;
        if (email) setFormData((prev) => ({ ...prev, email }));
      }
    } catch {}
  }, []);

  const totalAmount =
    cart?.cartItems?.reduce(
      (sum, item) =>
        sum + (item.product.specialPrice || item.product.price) * item.quantity,
      0
    ) || 0;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 🟢 SỬA LẠI Ở ĐÂY — chỉ thay đổi phần API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Lấy email từ form hoặc localStorage
      let email = formData.email;
      if (!email) {
        const raw = localStorage.getItem("user");
        if (raw) {
          try {
            const u = JSON.parse(raw);
            email = u?.email || u?.userEmail;
          } catch {}
        }
      }

      if (!email) {
        setMessage("❌ Vui lòng nhập hoặc đăng nhập để thanh toán.");
        setLoading(false);
        return;
      }

      const cartId = cart?.cartId || cart?.id;
      if (!cartId) {
        setMessage("❌ Không tìm thấy giỏ hàng để đặt hàng.");
        setLoading(false);
        return;
      }

      const paymentMethod = "cash"; // bạn có thể cho người dùng chọn sau

      // 🔥 Ghép đúng URL thật
      const url = `http://localhost:8080/api/public/users/${encodeURIComponent(
        email
      )}/carts/${cartId}/payments/${paymentMethod}/order`;

      console.log("📦 Đặt hàng:", url);

      // Bạn có thể gửi kèm formData nếu muốn lưu thông tin người nhận
      const orderData = {
        ...formData,
        total: totalAmount,
        items: cart.cartItems.map((item) => ({
          productId: item.product.productId,
          quantity: item.quantity,
        })),
      };

      const authToken = localStorage.getItem("authToken") || localStorage.getItem("token");
      const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
      let res;
      try {
        res = await axios.post(url, orderData, { headers });
      } catch (e) {
        if (e?.response?.status === 404) {
          // Fallback 1: legacy endpoint
          try {
            res = await axios.post("http://localhost:8080/api/public/orders", orderData, { headers });
          } catch (e2) {
            if (e2?.response?.status === 404) {
              // Fallback 2: by cart only with payment as query
              const altUrl = `http://localhost:8080/api/public/carts/${cartId}/order?payment=${paymentMethod}`;
              res = await axios.post(altUrl, orderData, { headers });
            } else {
              throw e2;
            }
          }
        } else {
          throw e;
        }
      }

      if (res.status === 200 || res.status === 201) {
        try {
          if (res.data) {
            localStorage.setItem("lastOrder", JSON.stringify(res.data));
          }
        } catch {}
        setMessage("✅ Đặt hàng thành công!");
        clearCart();
        navigate("/success");
      } else {
        setMessage("❌ Có lỗi xảy ra, vui lòng thử lại.");
      }
    } catch (err) {
      const status = err?.response?.status;
      console.error("💥 Lỗi khi đặt hàng:", status, err?.response?.data || err);
      setMessage(`❌ Không thể gửi đơn hàng${status ? ` (HTTP ${status})` : ""}. Vui lòng thử lại.`);
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h4>🛒 Giỏ hàng của bạn đang trống</h4>
        <a href="/product" className="btn btn-warning mt-3">
          Tiếp tục mua sắm
        </a>
      </div>
    );
  }

  // 👇 GIỮ NGUYÊN GIAO DIỆN
  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Cột trái - Thông tin nhận hàng */}
        <div className="col-lg-8">
          <h4 className="fw-bold mb-3">Thông tin nhận hàng</h4>
          <form onSubmit={handleSubmit} className="border rounded p-4 shadow-sm bg-white">
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Email"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Họ và tên</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="form-control"
                placeholder="Họ và tên"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Số điện thoại</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control"
                placeholder="Số điện thoại"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Địa chỉ</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                placeholder="Địa chỉ nhận hàng"
              />
            </div>

            {/* Khu vực địa chỉ chọn tỉnh/huyện/xã */}
            <div className="row mb-3">
              <div className="col-md-4">
                <select
                  className="form-select"
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                >
                  <option value="">Tỉnh/Thành</option>
                  <option value="HCM">Hồ Chí Minh</option>
                  <option value="HN">Hà Nội</option>
                </select>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                >
                  <option value="">Quận/Huyện</option>
                  <option value="1">Quận 1</option>
                  <option value="2">Quận 2</option>
                </select>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  name="ward"
                  value={formData.ward}
                  onChange={handleChange}
                >
                  <option value="">Phường/Xã</option>
                  <option value="Bến Nghé">Bến Nghé</option>
                  <option value="Thảo Điền">Thảo Điền</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Ghi chú</label>
              <textarea
                name="note"
                rows="2"
                value={formData.note}
                onChange={handleChange}
                className="form-control"
                placeholder="Ghi chú cho đơn hàng (nếu có)"
              ></textarea>
            </div>

            <h5 className="fw-bold mt-4 mb-3">Thanh toán</h5>
            <div className="form-check border rounded p-3 mb-4">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                id="cod"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="cod">
                Thanh toán khi giao hàng (COD)
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Đang xử lý..." : "Đặt hàng"}
            </button>
          </form>
        </div>

        {/* Cột phải - Đơn hàng */}
        <div className="col-lg-4">
          <div className="border rounded p-4 shadow-sm bg-white">
            <h5 className="fw-bold mb-3">
              Đơn hàng ({cart.cartItems.length} sản phẩm)
            </h5>

            {cart.cartItems.map((item) => (
              <div
                key={item.product.productId}
                className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2"
              >
                <div className="d-flex align-items-center">
                  <img
                    src={`http://localhost:8080/api/public/products/images/${item.product.image}`}
                    alt={item.product.productName}
                    className="rounded me-2"
                    style={{ width: 50, height: 50, objectFit: "cover" }}
                  />
                  <div>
                    <div className="fw-semibold">{item.product.productName}</div>
                    <small className="text-muted">x{item.quantity}</small>
                  </div>
                </div>
                <span>
                  {(
                    (item.product.specialPrice || item.product.price) *
                    item.quantity
                  ).toLocaleString()}
                  ₫
                </span>
              </div>
            ))}

            <div className="input-group my-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nhập mã giảm giá"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
              />
              <button className="btn btn-secondary">Áp dụng</button>
            </div>

            <div className="d-flex justify-content-between">
              <span>Tạm tính:</span>
              <strong>{totalAmount.toLocaleString()}₫</strong>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Phí vận chuyển:</span>
              <span>-</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-3">
              <strong>Tổng cộng:</strong>
              <strong className="text-danger fs-5">
                {totalAmount.toLocaleString()}₫
              </strong>
            </div>

            <a href="/cart" className="text-decoration-none">
              ← Quay về giỏ hàng
            </a>
          </div>
        </div>
      </div>

      {message && (
        <div className="alert alert-info text-center mt-4">{message}</div>
      )}
    </div>
  );
};

export default Checkout;
