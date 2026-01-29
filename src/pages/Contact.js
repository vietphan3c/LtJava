import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Hook up to backend endpoint if available
    setStatus("Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold mb-4">Liên hệ</h2>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="mb-3">Gửi tin nhắn</h5>
                {status && (
                  <div className="alert alert-success py-2" role="alert">
                    {status}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Họ và tên</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Nội dung</label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows="5"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button className="btn btn-warning fw-semibold" type="submit">
                    Gửi liên hệ
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="mb-3">Thông tin</h5>
                <ul className="list-unstyled mb-3">
                  <li className="mb-2">📍 123 Đường Cà Phê, Quận 1, TP.HCM</li>
                  <li className="mb-2">☎️ 0123 456 789</li>
                  <li className="mb-2">✉️ support@dini.coffee</li>
                </ul>
                <div className="ratio ratio-16x9 rounded overflow-hidden">
                  <iframe
                    title="map"
                    src="https://www.google.com/maps?q=Ho+Chi+Minh+City&output=embed"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
