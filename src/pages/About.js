import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
  return (
    <div className="container my-5">
      {/* Tiêu đề */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-brown">☕ Về Chúng Tôi</h2>
        <p className="text-muted fs-5">
          Chào mừng bạn đến với <strong>DINI Coffee</strong> – nơi hương vị và
          đam mê hòa quyện trong từng tách cà phê.
        </p>
      </div>

      {/* Giới thiệu */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="Không gian quán cà phê"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4 className="fw-semibold mb-3 text-brown">🌿 Câu chuyện của chúng tôi</h4>
          <p>
            Từ niềm đam mê với hạt cà phê Việt Nam, <strong>DINI Coffee</strong> được
            thành lập với sứ mệnh mang đến cho khách hàng những ly cà phê đậm đà
            hương vị, được pha chế tỉ mỉ từ những hạt cà phê chất lượng cao.
          </p>
          <p>
            Chúng tôi tin rằng, một tách cà phê ngon không chỉ giúp bạn tỉnh táo mà
            còn mang lại cảm hứng sáng tạo và kết nối mọi người.
          </p>
        </div>
      </div>

      {/* Sứ mệnh và cam kết */}
      <div className="row mb-5">
        <div className="col-md-6">
          <h4 className="fw-semibold mb-3 text-brown">🎯 Sứ mệnh của DINI Coffee</h4>
          <p>
            Mang hương vị cà phê Việt đến gần hơn với mọi người, kết hợp giữa
            truyền thống và phong cách hiện đại.
          </p>
        </div>
        <div className="col-md-6">
          <h4 className="fw-semibold mb-3 text-brown">💎 Cam kết của chúng tôi</h4>
          <ul className="list-unstyled">
            <li>✅ 100% cà phê nguyên chất – không pha trộn tạp chất</li>
            <li>🚚 Giao hàng nhanh, phục vụ tận tâm</li>
            <li>🤎 Không gian quán ấm cúng, hiện đại</li>
            <li>🌱 Hỗ trợ nông dân trồng cà phê bền vững</li>
          </ul>
        </div>
      </div>

      {/* Hình ảnh thêm */}
      <div className="text-center mb-5">
        <img
          src="https://images.unsplash.com/photo-1510626176961-4b37d0d52ad2"
          alt="Cà phê rang xay"
          className="img-fluid rounded shadow"
          style={{ maxWidth: "700px" }}
        />
      </div>

      {/* Lời kết */}
      <div className="text-center">
        <h5 className="fw-bold text-brown">
          “DINI Coffee – Nâng niu từng hương vị, đánh thức mọi giác quan.”
        </h5>
      </div>
    </div>
  );
};

// CSS nội tuyến
const style = document.createElement("style");
style.innerHTML = `
  .text-brown {
    color: #6f4e37;
  }
  body {
    background-color: #fffaf5;
  }
`;
document.head.appendChild(style);

export default About;
