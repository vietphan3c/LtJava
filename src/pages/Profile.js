import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        // Lấy user từ localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        const email = user?.email;
        if (!email) {
          setError("⚠️ Không tìm thấy email người dùng. Vui lòng đăng nhập lại.");
          setLoading(false);
          return;
        }

        // Gọi API
        const res = await axios.get(
          `http://localhost:8080/api/public/users/email/${email}`
        );

        setProfile(res.data);
      } catch (err) {
        console.error(err);
        const msg =
          err?.response?.data?.message ||
          "❌ Không thể tải thông tin người dùng.";
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading)
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-3">Đang tải thông tin...</p>
      </div>
    );

  if (error)
    return (
      <div className="container my-5">
        <div className="alert alert-danger text-center shadow-sm">{error}</div>
      </div>
    );

  return (
    <div className="container my-5">
      {/* Tiêu đề */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-brown">👤 Hồ sơ cá nhân</h2>
        <p className="text-muted">
          Quản lý thông tin tài khoản và địa chỉ giao hàng của bạn.
        </p>
      </div>

      {/* Thông tin người dùng */}
      <div className="row g-4">
        {/* Cột trái */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-brown mb-3">Thông tin cá nhân</h5>
              <div className="mb-2">
                <strong>Họ tên:</strong> {profile?.firstName} {profile?.lastName}
              </div>
              <div className="mb-2">
                <strong>Email:</strong> {profile?.email}
              </div>
              <div className="mb-2">
                <strong>Số điện thoại:</strong>{" "}
                {profile?.mobileNumber || "Chưa cập nhật"}
              </div>
              <div className="mt-3 text-end">
                <button className="btn btn-outline-warning btn-sm">
                  Cập nhật thông tin
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-brown mb-3">Địa chỉ giao hàng</h5>
              {profile?.address ? (
                <>
                  <p className="mb-1">
                    <strong>Địa chỉ:</strong> {profile.address}
                  </p>
                  <p className="mb-1">
                    <strong>Thành phố:</strong> {profile.city || "Chưa có"}
                  </p>
                </>
              ) : (
                <p className="text-muted fst-italic">Chưa có địa chỉ mặc định</p>
              )}
              <div className="mt-3 text-end">
                <button className="btn btn-outline-warning btn-sm">
                  Thêm địa chỉ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// CSS nội tuyến để đồng bộ với giao diện cà phê
const style = document.createElement("style");
style.innerHTML = `
  body {
    background-color: #fffaf5;
  }
  .text-brown {
    color: #6f4e37;
  }
  .btn-outline-warning {
    color: #6f4e37;
    border-color: #d4a373;
  }
  .btn-outline-warning:hover {
    background-color: #d4a373;
    color: white;
  }
`;
document.head.appendChild(style);

export default Profile;
