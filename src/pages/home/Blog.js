import React from 'react'

const blogs = [
  { title: 'Hành trình của hạt cà phê', img: '/images/blog1.jpg' },
  { title: 'Cách pha cà phê phin ngon', img: '/images/blog2.jpg' },
  { title: 'Câu chuyện cà phê Việt Nam', img: '/images/blog3.jpg' },
]

const Blog = () => {
  return (
    <section className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-5 text-dark">Blog Cà Phê</h2>
        <div className="row g-4">
          {blogs.map((b, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100 hover-lift">
                <img src="https://bizweb.dktcdn.net/100/451/095/articles/t6.jpg?v=1648451454637" className="card-img-top" alt={b.title} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{b.title}</h5>
                  <div className="mt-auto">
                    <a href="#" className="btn btn-warning">Đọc thêm</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
