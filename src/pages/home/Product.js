import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import { SEARCH } from "../../api/apiService";
import { CartContext } from "../../context/CartContext";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const keyword = params.get("keyword") || "";
  const { addToCart } = useContext(CartContext);
  const [page, setPage] = useState(0);
  const [pageSize] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  const [searchCache, setSearchCache] = useState([]); // lưu toàn bộ kết quả tìm kiếm (nếu mảng)

  // 🧩 Lấy danh sách sản phẩm mới nhất
  useEffect(() => {
    let canceled = false;
    const fetchData = async () => {
      try {
        if (keyword.trim()) {
          const data = await SEARCH(keyword.trim());
          if (canceled) return;
          if (Array.isArray(data)) {
            // search without pagination: show all
            setSearchCache(data);
            setProducts(data);
            setTotalPages(1);
          } else {
            // server returned pageable object
            const list = data?.content || [];
            setProducts(list);
            // hide pagination on search even if server is paged
            setTotalPages(1);
            setSearchCache(list);
          }
        } else {
          const res = await axios.get(
            `http://localhost:8080/api/public/products?pageNumber=${page}&pageSize=${pageSize}&sortBy=productId&sortOrder=DESC`
          );
          if (!canceled) {
            const allProducts = res.data.content || [];
            setProducts(allProducts);
            setTotalPages(res.data?.totalPages || 1);
            setSearchCache([]);
          }
        }
      } catch (err) {
        console.error("❌ Lỗi tải sản phẩm:", err);
      }
    };
    fetchData();
    return () => {
      canceled = true;
    };
  }, [keyword, page, pageSize]);

  // Khi keyword thay đổi, reset trang về 0
  useEffect(() => {
    setPage(0);
  }, [keyword]);

  // Nếu đang ở chế độ tìm kiếm, không phân trang: luôn hiển thị toàn bộ searchCache
  useEffect(() => {
    if (!keyword.trim()) return;
    if (!Array.isArray(searchCache) || searchCache.length === 0) return;
    setProducts(searchCache);
  }, [page, pageSize]);

  // 🧩 Xử lý thêm vào giỏ hàng
  const handleAddToCart = async (productId) => {
    setMessage("");
    try {
      const result = await addToCart(productId, 1);
      if (result.success) {
        setMessage("✅ Đã thêm sản phẩm vào giỏ hàng!");
      } else {
        setMessage(`❌ ${result.message}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Đã xảy ra lỗi khi thêm sản phẩm vào giỏ hàng.");
    }
  };

  return (
    <>
      {/* 🧁 CSS nội tuyến */}
      <style>{`
        .product-card {
          border: none;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          background: #fff;
        }
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .product-img {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-top-left-radius: 0.75rem;
          border-top-right-radius: 0.75rem;
          transition: transform 0.3s ease;
        }
        .product-img:hover {
          transform: scale(1.05);
        }
        .discount-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #dc3545;
          color: white;
          font-weight: 600;
          font-size: 0.8rem;
          border-radius: 12px;
          padding: 4px 10px;
        }
        .product-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 6px;
          color: #222;
        }
        .product-title:hover {
          color: #c27a00;
        }
        .price {
          font-weight: 700;
          color: #000;
        }
        .old-price {
          color: #999;
          text-decoration: line-through;
          font-size: 0.9rem;
        }
      `}</style>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h3 className="m-0 fw-bold text-dark">{keyword ? `Kết quả tìm kiếm: "${keyword}"` : "Tất cả sản phẩm"}</h3>
          </div>

          {message && (
            <div className="alert alert-info py-2 text-center">{message}</div>
          )}

          <div className="row g-4">
            {products.length > 0 ? (
              products.map((product) => (
                <div
                  key={product.productId}
                  className="col-xl-3 col-lg-4 col-md-6 col-6"
                >
                  <div className="product-card h-100">
                    {/* Ảnh sản phẩm */}
                    <div className="position-relative">
                      <Link to={`/product/${product.productId}`}>
                        <img
                          src={`http://localhost:8080/api/public/products/images/${product.image}`}
                          alt={product.productName}
                          className="product-img"
                          onError={(e) => (e.target.src = "/no-image.png")}
                        />
                      </Link>
                      {product.discount > 0 && (
                        <span className="discount-badge">
                          -{product.discount}%
                        </span>
                      )}
                    </div>

                    {/* Nội dung */}
                    <div className="p-3 d-flex flex-column">
                      <Link
                        to={`/product/${product.productId}`}
                        className="text-decoration-none"
                      >
                        <h6
                          className="product-title text-truncate"
                          title={product.productName}
                        >
                          {product.productName}
                        </h6>
                      </Link>

                      <div className="mt-auto">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="price">
                            {product.specialPrice?.toLocaleString()}đ
                          </span>
                          {product.discount > 0 && (
                            <span className="old-price">
                              {product.price?.toLocaleString()}đ
                            </span>
                          )}
                        </div>

                        <button
                          className="btn btn-warning btn-sm w-100 fw-semibold"
                          onClick={() => handleAddToCart(product.productId)}
                        >
                          🛒 Thêm vào giỏ hàng
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>Đang tải sản phẩm...</p>
            )}
          </div>

          {/* Phân trang */}
          {totalPages > 1 && (
            <nav className="mt-4 d-flex justify-content-center">
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${page === 0 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setPage((p) => Math.max(0, p - 1))}>
                    «
                  </button>
                </li>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <li key={i} className={`page-item ${i === page ? "active" : ""}`}>
                    <button className="page-link" onClick={() => setPage(i)}>
                      {i + 1}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${page >= totalPages - 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}>
                    »
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </section>
    </>
  );
};

export default Product;
