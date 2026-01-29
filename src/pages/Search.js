import React, { useEffect, useRef, useState } from 'react'
import { SEARCH } from '../api/apiService'

const Search = () => {
    const [q, setQ] = useState('')
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [open, setOpen] = useState(false)
    const [activeIdx, setActiveIdx] = useState(-1)
    const debounceRef = useRef(null)
    const inputRef = useRef(null)
    const abortRef = useRef(null)

    const normalize = (item) => ({
        id: item.id ?? item.productId ?? item.code ?? item.sku,
        name: item.name ?? item.productName ?? item.title ?? 'Sản phẩm',
        price: (item.specialPrice ?? item.price) ?? undefined,
        image: item.imageUrl || item.image || item.thumbnail,
    })

    const fetchResults = async (keyword) => {
        if (abortRef.current) {
            try { abortRef.current.abort() } catch {}
        }
        // Tối thiểu 2 ký tự mới tìm
        if (!keyword || keyword.trim().length < 2) {
            setResults([])
            setError('')
            setLoading(false)
            return
        }
        const controller = new AbortController()
        abortRef.current = controller
        try {
            setError('')
            setLoading(true)
            const data = await SEARCH(keyword)
            const raw = Array.isArray(data) ? data : (data?.content || [])
            const mapped = raw.map(normalize).filter(r => r.id)
            setResults(mapped)
        } catch (err) {
            if (controller.signal.aborted) return
            const msg = err?.response?.data?.message || 'Lỗi tìm kiếm'
            setError(msg)
        } finally {
            if (!controller.signal.aborted) setLoading(false)
        }
    }

    const handleSearch = async (e) => {
        e.preventDefault()
        setOpen(true)
        await fetchResults(q)
    }

    // Focus: mở dropdown và tải ngay (dùng query hiện tại, có thể rỗng)
    const handleFocus = async () => {
        setOpen(true)
        // Nếu chưa có kết quả, fetch ngay
        if (!results || results.length === 0) {
            await fetchResults(q)
        }
    }

    // Blur: đóng dropdown (delay nhẹ để cho phép click)
    const handleBlur = () => {
        setTimeout(() => setOpen(false), 120)
    }

    // Debounce khi gõ
    useEffect(() => {
        if (!open) return
        if (debounceRef.current) clearTimeout(debounceRef.current)
        debounceRef.current = setTimeout(() => {
            fetchResults(q)
        }, 300)
        return () => clearTimeout(debounceRef.current)
    }, [q, open])

    // Đóng khi ESC
    useEffect(() => {
        const onKey = (e) => {
            if (!open) return
            if (e.key === 'Escape') setOpen(false)
            if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActiveIdx((idx) => Math.min((results?.length ?? 0) - 1, idx + 1))
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActiveIdx((idx) => Math.max(-1, idx - 1))
            }
            if (e.key === 'Enter') {
                if (activeIdx >= 0 && results[activeIdx]) {
                    window.location.href = `/product/${results[activeIdx].id}`
                } else if (q && q.trim().length >= 2) {
                    window.location.href = `/product?keyword=${encodeURIComponent(q.trim())}`
                }
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, results, activeIdx, q])

    return (
        <div className="container my-5">
            <h3 className="mb-4">Tìm kiếm</h3>
            <form className="mb-4" onSubmit={handleSearch} autoComplete="off">
                <div className="position-relative">
                    <div className="input-group">
                        <input
                            ref={inputRef}
                            className="form-control"
                            placeholder="Từ khóa..."
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                        <button className="btn btn-warning" type="submit">Tìm</button>
                    </div>

                    {open && (
                        <div className="bg-white border rounded shadow-sm position-absolute w-100 mt-1" style={{ zIndex: 1050 }} onMouseDown={(e) => e.preventDefault()}>
                            {loading && (
                                <div className="p-2 text-muted small">Đang tải...</div>
                            )}
                            {!loading && (q.trim().length < 2) && (
                                <div className="p-2 text-muted small">Nhập ít nhất 2 ký tự để tìm kiếm</div>
                            )}
                            {!loading && q.trim().length >= 2 && results.length === 0 && (
                                <div className="p-2 text-muted small">Không có kết quả</div>
                            )}
                            {!loading && q.trim().length >= 2 && results.slice(0, 8).map((item, idx) => (
                                <a
                                    key={item.id}
                                    href={`/product/${item.id}`}
                                    className={`text-decoration-none text-dark d-flex align-items-center p-2 hover-bg ${idx === activeIdx ? 'bg-light' : ''}`}
                                >
                                    <div className="me-2" style={{ width: 40, height: 40 }}>
                                        <img
                                            src={item.image ? `http://localhost:8080/api/public/products/images/${item.image}` : '/no-image.png'}
                                            onError={(e) => (e.currentTarget.src = '/no-image.png')}
                                            alt={item.name}
                                            style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }}
                                        />
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="fw-semibold small text-truncate" title={item.name}>
                                            {item.name}
                                        </div>
                                        {typeof item.price !== 'undefined' && (
                                            <div className="text-muted small">
                                                {item.price?.toLocaleString()}đ
                                            </div>
                                        )}
                                    </div>
                                </a>
                            ))}
                            {!loading && q.trim().length >= 2 && results.length > 0 && (
                                <div className="border-top p-2 text-end">
                                    <a className="small" href={`/product?keyword=${encodeURIComponent(q.trim())}`}>Xem tất cả kết quả</a>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </form>
            {error && (
                <div className="alert alert-danger">{error}</div>
            )}
            <div className="row">
                {results.map(p => (
                    <div className="col-md-4 mb-3" key={p.id}>
                        <div className="card h-100">
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{p.name}</h5>
                                {typeof p.price !== 'undefined' && (
                                    <p className="mb-4">Giá: {p.price.toLocaleString()}đ</p>
                                )}
                                <button className="btn btn-outline-warning mt-auto">Thêm vào giỏ</button>
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="col-12 text-center text-muted">Đang tải...</div>
                )}
            </div>
            <style>{`
              .hover-bg:hover { background: #f8f9fa; }
            `}</style>
        </div>
    )
}

export default Search


