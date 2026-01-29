import React, { useState } from "react";
import { REGISTER } from "../../api/apiService";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("❌ Mật khẩu xác nhận không khớp!");
      return;
    }

    if (password.length < 6) {
      setError("⚠️ Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    if (!firstName || !lastName || !mobileNumber || !email) {
      setError("⚠️ Vui lòng điền đầy đủ thông tin bắt buộc!");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const res = await REGISTER({
        firstName,
        lastName,
        mobileNumber,
        email,
        password,
        confirmPassword,
      });
      if (res?.status === 200 || res?.status === 201) {
        alert("🎉 Đăng ký thành công!");
        navigate("/login");
      } else {
        setError("❌ Đăng ký thất bại, vui lòng thử lại.");
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "❌ Đăng ký thất bại.";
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
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "450px" }}>
        <h3 className="text-center mb-3 text-warning fw-bold">Tạo tài khoản</h3>
        <p className="text-center text-muted mb-4">
          Nhập thông tin bên dưới để đăng ký tài khoản mới
        </p>

        {error && (
          <div className="alert alert-danger text-center py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-2">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Họ</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Nguyễn"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Tên</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="An"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row g-3 mb-2">
            <div className="col-12">
              <label className="form-label fw-semibold">Số di động</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="0123456789"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
              />
            </div>
          </div>

          

          <div className="mb-2">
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

          <div className="mb-2">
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

          <div className="mb-4">
            <label className="form-label fw-semibold">Xác nhận mật khẩu</label>
            <input
              type="password"
              className="form-control form-control-sm"
              placeholder="******"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              "Đăng ký"
            )}
          </button>

          <div className="text-center mt-3">
            <p className="text-muted mb-0">
              Đã có tài khoản?{" "}
              <a href="/login" className="text-decoration-none text-warning fw-semibold">
                Đăng nhập
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
