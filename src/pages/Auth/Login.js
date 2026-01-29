import React, { useState } from "react";
import { LOGIN } from "../../api/apiService";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      const res = await LOGIN({ email, password });

      const token = res?.normalizedToken || res?.data?.token || res?.data?.accessToken || res?.data?.message;

      if (token) {
        localStorage.setItem("authToken", token);
        localStorage.setItem("user", JSON.stringify({ email }));
        navigate("/");
      } else {
        setError("❌ Đăng nhập thất bại: không nhận được token");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || "❌ Đăng nhập thất bại";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100 bg-light"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "420px" }}>
        <h3 className="text-center mb-3 text-warning fw-bold">Đăng nhập</h3>
        <p className="text-center text-muted mb-4">
          Vui lòng nhập thông tin tài khoản của bạn
        </p>

        {error && (
          <div className="alert alert-danger text-center py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control form-control-sm"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Mật khẩu</label>
            <input
              type="password"
              className="form-control form-control-sm"
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading ? (
              <span>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                ></span>
                Đang xử lý...
              </span>
            ) : (
              "Đăng nhập"
            )}
          </button>

          <div className="text-center mt-3">
            <p className="text-muted mb-0">
              Chưa có tài khoản?{" "}
              <a
                href="/register"
                className="text-decoration-none text-warning fw-semibold"
              >
                Đăng ký ngay
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
