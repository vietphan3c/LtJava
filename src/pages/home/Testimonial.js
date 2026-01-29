import React from 'react'

const testimonials = [
  { name: 'Lan Anh', text: 'Cà phê thơm ngon, đậm đà và đóng gói rất đẹp!' },
  { name: 'Dino', text: 'Không gian quán ấm cúng, nhân viên thân thiện.' },
  { name: 'Hân Di', text: 'Ly cappuccino tuyệt vời nhất mà tôi từng thử!' },
]

const Testimonial = () => {
  return (
    <section className="py-5 bg-dark text-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4 text-warning">Khách hàng nói gì</h2>
        <div className="row g-4">
          {testimonials.map((t, index) => (
            <div className="col-md-4" key={index}>
              <div className="p-4 border rounded-4 bg-secondary bg-opacity-25 h-100 hover-lift">
                <p className="fst-italic mb-3">"{t.text}"</p>
                <h6 className="fw-bold mt-2 text-warning">{t.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
