import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  useEffect(() => {
    if (cart?.cartItems) {
      console.log(
        "[Cart] updated:",
        cart.cartItems.map((i) => ({
          name: i.product?.productName,
          quantity: i.quantity,
          price: i.productPrice,
        }))
      );
    }
  }, [cart]);

  const handleRemove = async (ids) => {
    await removeFromCart(ids);
  };

  const handleQuantityChange = (ids, quantity) => {
    updateQuantity(ids, quantity);
  };

  const visibleItems = Array.isArray(cart?.cartItems)
    ? cart.cartItems.filter((it) => (it?.quantity || 0) > 0)
    : [];

  if (!cart || visibleItems.length === 0) {
    return (
      <div className="container text-center py-5">
        <h4 className="text-muted mb-4">🛒 Giỏ hàng của bạn đang trống</h4>
        <Link to="/product" className="btn btn-warning">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="mb-4 fw-semibold text-center">🛍️ Giỏ hàng của bạn</h3>
      <div className="row">
        {/* Danh sách sản phẩm */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              {visibleItems.map((item) => (
                <div
                  key={item.cartItemId}
                  className="d-flex align-items-center border-bottom py-3"
                >
                  {/* Ảnh sản phẩm */}
                  <img
                    src={`http://localhost:8080/api/public/products/images/${item.product?.image}`}
                    alt={item.product?.productName}
                    className="rounded me-3"
                    style={{ width: 90, height: 90, objectFit: "cover" }}
                  />

                  {/* Thông tin sản phẩm */}
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.product?.productName}</h6>
                    <p className="mb-1 text-muted small">
                      {item.product?.category?.categoryName || "Sản phẩm"}
                    </p>
                    <div className="d-flex align-items-center gap-3">
                      <strong className="text-danger">
                        {item.productPrice?.toLocaleString("vi-VN")} ₫
                      </strong>
                      {item.product?.discount > 0 && (
                        <small className="text-muted text-decoration-line-through">
                          {item.product?.price?.toLocaleString("vi-VN")} ₫
                        </small>
                      )}
                    </div>
                  </div>

                  {/* Số lượng */}
                  <div className="d-flex align-items-center me-3">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() =>
                        handleQuantityChange(
                          { productId: item.product?.productId },
                          Math.max(1, item.quantity - 1)
                        )
                      }
                    >
                      -
                    </button>
                    <span className="mx-2">{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() =>
                        handleQuantityChange(
                          { productId: item.product?.productId },
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  {/* Xóa sản phẩm */}
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() =>
                      handleRemove({
                        productId: item.product?.productId,
                        cartItemId: item.cartItemId,
                      })
                    }
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tổng tiền */}
        <div className="col-lg-4 mt-4 mt-lg-0">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-semibold mb-3">Tổng đơn hàng</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Tạm tính:</span>
                <span>{cart.totalPrice?.toLocaleString("vi-VN")} ₫</span>
              </div>
              <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
                <span>Phí vận chuyển:</span>
                <span>Miễn phí</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <strong>Tổng cộng:</strong>
                <strong className="text-danger">
                  {cart.totalPrice?.toLocaleString("vi-VN")} ₫
                </strong>
              </div>
              <Link to="/checkout" className="btn btn-warning w-100 mb-2">
                Tiến hành thanh toán
              </Link>
              <Link to="/product" className="btn btn-outline-secondary w-100">
                Tiếp tục mua hàng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
