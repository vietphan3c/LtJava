import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

const ProductListByCategory = () => {
  const { categoryId, categoryName } = useParams()
  const [products, setProducts] = useState([])
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)

  const handleAddToCart = async (productId) => {
    setMessage('')
    try {
      const result = await addToCart(productId, 1)
      if (result?.success) {
        setMessage('✅ Đã thêm sản phẩm vào giỏ hàng!')
        setMessageType('success')
      } else {
        setMessage(`❌ ${result?.message || 'Không thể thêm sản phẩm.'}`)
        setMessageType('danger')
      }
    } catch (e) {
      setMessage('❌ Đã xảy ra lỗi khi thêm sản phẩm vào giỏ hàng.')
      setMessageType('danger')
    }
  }

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/public/categories/${categoryId}/products`)
      .then((res) => {
        setProducts(res.data.content || [])
      })
      .catch((err) => {
        console.error('Lỗi tải sản phẩm:', err)
      })
  }, [categoryId])

  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 2500)
    return () => clearTimeout(t)
  }, [message])

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark">
          Sản phẩm thuộc danh mục "{decodeURIComponent(categoryName)}"
        </h3>
        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
          ← Quay lại
        </button>
      </div>

      {message && (
        <div className={`alert alert-${messageType} py-2 text-center`}>{message}</div>
      )}

      <div className="row g-4">
        {products.length > 0 ? (
          products.map((p) => (
            <div className="col-6 col-md-3" key={p.productId}>
              <div className="card border-0 shadow-sm h-100">
                <Link to={`/product/${p.productId}`} className="d-block">
                  <img
                    src={`http://localhost:8080/api/public/products/images/${p.image}`}
                    className="card-img-top"
                    alt={p.productName}
                    onError={(e) => (e.currentTarget.src = '/no-image.png')}
                  />
                </Link>
                <div className="card-body">
                  <Link to={`/product/${p.productId}`} className="text-decoration-none">
                    <h6 className="card-title m-0">{p.productName}</h6>
                  </Link>
                  <p className="text-muted mb-0">{p.price?.toLocaleString()} ₫</p>
                  <button
                    className="btn btn-warning btn-sm w-100 mt-2"
                    onClick={() => handleAddToCart(p.productId)}
                  >
                    🛒 Thêm vào giỏ hàng
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>Không có sản phẩm nào trong danh mục này.</p>
        )}
      </div>
    </div>
  )
}

export default ProductListByCategory

