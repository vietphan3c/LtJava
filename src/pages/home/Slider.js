import React from "react";
const Slider = () => (
  <section className="py-4">
    <div className="container">
      <div id="carousel1_indicator" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carousel1_indicator" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carousel1_indicator" data-bs-slide-to="1" aria-label="Slide 2"></button>
        </div>
        <div className="carousel-inner rounded-4 overflow-hidden shadow-sm">
          <div className="carousel-item active position-relative">
            <img src={require('../../assets/images/banners/slide-lg-3.jpg')} className="d-block w-100" alt="First slide" />
            <div className="position-absolute top-50 start-50 translate-middle text-center text-light">
              <h2 className="fw-bold mb-2">Hương vị cà phê đích thực</h2>
              <p className="mb-3">Thưởng thức từng khoảnh khắc với Coffee Haven</p>
              <a href="/menu" className="btn btn-warning">Khám phá ngay</a>
            </div>
          </div>
          <div className="carousel-item position-relative">
            <img src={require('../../assets/images/banners/slide-lg-2.jpg')} className="d-block w-100" alt="Second slide" />
            <div className="position-absolute top-50 start-50 translate-middle text-center text-light">
              <h2 className="fw-bold mb-2">Đậm đà và tinh tế</h2>
              <p className="mb-3">Trọn vị trong từng giọt</p>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carousel1_indicator" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carousel1_indicator" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  </section>
);

export default Slider