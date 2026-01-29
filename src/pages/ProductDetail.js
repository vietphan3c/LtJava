import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductDetail = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8080/api/public/products/${id}`
        );
        setProduct(data);
      } catch (err) {
        console.error("Không thể tải sản phẩm", err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product.productId, quantity);
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;
    try {
      const res = await addToCart(product.productId, quantity);
      // Điều hướng sang checkout ngay lập tức (bất kể kết quả),
      // nếu cần có thể kiểm tra res?.success trước khi navigate
      navigate("/checkout");
    } catch (e) {
      navigate("/checkout");
    }
  };

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-2">Đang tải sản phẩm...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="text-muted m-0">
          <Link to="/" className="text-decoration-none">Trang chủ</Link>
          <span className="mx-2">/</span>
          <span className="text-dark">{product.productName}</span>
        </h6>
        <Link to="/product" className="btn btn-outline-primary btn-sm">Xem thêm sản phẩm</Link>
      </div>
      <div className="row g-5">
        {/* Ảnh sản phẩm */}
        <div className="col-md-6 text-center">
          <img
            src={`http://localhost:8080/api/public/products/images/${product.image}`}
            alt={product.productName}
            className="img-fluid rounded shadow-coffee transition-coffee"
            style={{ maxHeight: "460px", objectFit: "cover" }}
            onError={(e) => (e.currentTarget.src = "/no-image.png")}
          />
        </div>

        {/* Thông tin sản phẩm */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-2">{product.productName}</h2>
          <div className="text-muted mb-3">Mã SP: {product.productId}</div>

          <div className="mb-3">
            {product.specialPrice > 0 ? (
              <>
                <span className="text-muted text-decoration-line-through me-2">
                  {product.price.toLocaleString()}₫
                </span>
                <span className="text-danger fs-3 fw-semibold">
                  {product.specialPrice.toLocaleString()}₫
                </span>
              </>
            ) : (
              <span className="text-dark fs-3 fw-semibold">
                {product.price.toLocaleString()}₫
              </span>
            )}
          </div>

          <p className="text-secondary">{product.description}</p>

          {/* Số lượng */}
          <div className="d-flex align-items-center mb-3">
            <label className="me-2 fw-semibold">Số lượng:</label>
            <div className="input-group" style={{ width: "140px" }}>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Giảm số lượng"
              >
                −
              </button>
              <input
                type="text"
                className="form-control text-center"
                value={quantity}
                readOnly
                aria-label="Số lượng"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setQuantity((q) => Math.max(1, q + 1))}
                aria-label="Tăng số lượng"
              >
                +
              </button>
            </div>
          </div>

          {/* Nút thêm vào giỏ */}
          <div className="d-flex gap-2">
            <button
              className="btn btn-primary btn-lg px-4 transition-coffee"
              onClick={handleAddToCart}
            >
              Thêm vào giỏ hàng
            </button>
            <button
              className="btn btn-warning btn-lg px-4 transition-coffee"
              onClick={handleBuyNow}
            >
              Mua ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
