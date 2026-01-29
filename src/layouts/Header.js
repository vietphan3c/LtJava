import React, { useState, useContext, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { personCircle, cartOutline, searchOutline } from "ionicons/icons";
import { CartContext } from "../context/CartContext";
import { SEARCH } from "../api/apiService";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { cartCount } = useContext(CartContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState("");
  const debounceRef = useRef(null);
  const inputRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/product?keyword=${encodeURIComponent(searchTerm)}`);
    }
  };

  const fetchSearch = async (keyword) => {
    try {
      setSearchError("");
      setSearchLoading(true);
      const data = await SEARCH(keyword);
      setSearchResults(Array.isArray(data) ? data : data?.content || []);
    } catch (err) {
      setSearchError(err?.response?.data?.message || "Lỗi tìm kiếm");
    } finally {
      setSearchLoading(false);
    }
  };

  const onFocusSearch = async () => {
    setSearchOpen(true);
    if (!searchResults || searchResults.length === 0) {
      await fetchSearch(searchTerm);
    }
  };

  const onBlurSearch = () => {
    setTimeout(() => setSearchOpen(false), 120);
  };

  useEffect(() => {
    if (!searchOpen) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchSearch(searchTerm);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [searchTerm, searchOpen]);

  return (
    <header
      className="bg-dark text-light shadow-sm"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1030,
      }}
    >
      <div className="container py-2">
        <nav className="navbar navbar-expand-lg navbar-dark">
          {/* 🌟 Logo */}
          <Link
            to="/"
            className="navbar-brand d-flex align-items-center fw-bold fs-4 text-warning"
          >
            DINI Coffee
          </Link>

          {/* Nút menu di động */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navMenu"
          >
            {/* 🔸 Menu chính */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link px-3 fw-semibold">
                  Trang chủ
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link px-3 fw-semibold">
                  Giới thiệu
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/product" className="nav-link px-3 fw-semibold">
                  Sản phẩm
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link px-3 fw-semibold">
                  Liên hệ
                </Link>
              </li>
            </ul>

            {/* 🔎 Thanh tìm kiếm */}
            <form
              className="position-relative me-3"
              style={{ width: "260px", transition: "all 0.3s" }}
              onSubmit={handleSearch}
              autoComplete="off"
            >
              <div className="d-flex align-items-center bg-light rounded-pill px-3">
                <IonIcon icon={searchOutline} className="text-muted me-2" />
                <input
                  ref={inputRef}
                  type="text"
                  className="form-control border-0 bg-light py-1"
                  placeholder="Tìm sản phẩm..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={onFocusSearch}
                  onBlur={onBlurSearch}
                />
              </div>

              {searchOpen && (
                <div
                  className="bg-white border rounded shadow-sm position-absolute w-100 mt-2"
                  style={{ zIndex: 1060 }}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  {searchLoading && (
                    <div className="p-2 text-muted small">Đang tải...</div>
                  )}
                  {!searchLoading && searchResults.length === 0 && (
                    <div className="p-2 text-muted small">Không có kết quả</div>
                  )}
                  {!searchLoading &&
                    searchResults.slice(0, 8).map((item) => (
                      <Link
                        key={item.id || item.productId}
                        to={`/product/${item.id || item.productId}`}
                        className="text-decoration-none text-dark d-flex align-items-center p-2 result-row"
                      >
                        <div className="flex-grow-1">
                          <div
                            className="fw-semibold small text-truncate"
                            title={item.name || item.productName}
                          >
                            {item.name || item.productName}
                          </div>
                          {typeof (item.price || item.specialPrice) !== "undefined" && (
                            <div className="text-muted small">
                              {(item.specialPrice ?? item.price)?.toLocaleString()}đ
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                </div>
              )}
            </form>

            {/* 👤 Nếu đã đăng nhập */}
            {user ? (
              <div className="d-flex align-items-center gap-3">
                {/* 🛒 Giỏ hàng */}
                <button
                  className="btn btn-link text-light position-relative fs-4"
                  onClick={() => navigate("/cart")}
                >
                  <IonIcon icon={cartOutline} />
                  {cartCount > 0 && (
                    <span
                      className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                      style={{ fontSize: "0.7rem" }}
                    >
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Dropdown người dùng */}
                <div
                  className="dropdown"
                  onMouseEnter={() => setShowDropdown(true)}
                  onMouseLeave={() => setShowDropdown(false)}
                >
                  <button
                    className="btn btn-link text-warning fs-4 dropdown-toggle p-0"
                    id="userDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded={showDropdown}
                  >
                    <IonIcon icon={personCircle} />
                  </button>

                  <ul
                    className={`dropdown-menu dropdown-menu-end shadow-sm rounded-3 ${
                      showDropdown ? "show" : ""
                    }`}
                    aria-labelledby="userDropdown"
                  >
                    <li className="dropdown-item-text">
                      <strong>
                        {user.fullName || user.name || "Người dùng"}
                      </strong>
                      <div className="text-muted small">{user.email}</div>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        Thông tin cá nhân
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/orders">
                        Đơn hàng của tôi
                      </Link>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        Đăng xuất
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <>
                {/* 🔸 Nếu chưa đăng nhập */}
                <Link
                  to="/login"
                  className="btn btn-outline-light btn-sm px-3 me-2 rounded-pill"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/register"
                  className="btn btn-warning btn-sm px-3 rounded-pill fw-semibold"
                >
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
      <style>{`
        .result-row:hover { background: #f8f9fa; }
      `}</style>
    </header>
  );
};

export default Header;
