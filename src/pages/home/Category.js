import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const DEFAULT_IMAGE = "https://placehold.co/600x400?text=Category";
  const API_BASE = "http://localhost:8080";

  const toSlug = (name = "") =>
    name
      .toString()
      .normalize("NFD")
      .replace(/\p{Diacritic}+/gu, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const FALLBACKS = {
    coffee:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&h=400&q=80",
    tea:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&h=400&q=80",
    dessert:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&h=400&q=80",
  };

  const getNamedFallback = (name = "") => {
    const key = name.toLowerCase();
    if (key.includes("cà phê") || key.includes("cafe") || key.includes("coffee"))
      return FALLBACKS.coffee;
    if (key.includes("trà") || key.includes("tea")) return FALLBACKS.tea;
    if (key.includes("bánh") || key.includes("dessert") || key.includes("cake"))
      return FALLBACKS.dessert;
    return DEFAULT_IMAGE;
  };

  const getImageSrc = (image, name) => {
    if (!image) return getNamedFallback(name);
    if (/^https?:\/\//i.test(image)) return image;
    return `${API_BASE}/api/public/categories/images/${encodeURIComponent(
      image
    )}`;
  };

  useEffect(() => {
    axios
      .get(
        "http://localhost:8080/api/public/categories?pageNumber=0&pageSize=20&sortBy=categoryId&sortOrder=DESC"
      )
      .then((res) => setCategories(res.data.content || []))
      .catch((err) => console.error("Lỗi tải danh mục:", err));
  }, []);

  return (
    <section className="category_section_refined py-5">
      <div className="container">
        <h2 className="category_title_refined text-center mb-5">
          Danh Mục Sản Phẩm
        </h2>

        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={Math.min(categories.length, 3)}
          spaceBetween={28}
          pagination={false}
          navigation={true}
          grabCursor={true}
          centeredSlides={true}
          centeredSlidesBounds={true}
          watchOverflow={true}
          breakpoints={{
            300: { slidesPerView: Math.min(categories.length, 1), spaceBetween: 16 },
            576: { slidesPerView: Math.min(categories.length, 2), spaceBetween: 18 },
            768: { slidesPerView: Math.min(categories.length, 2), spaceBetween: 22 },
            991: { slidesPerView: Math.min(categories.length, 3), spaceBetween: 26 },
            1200: { slidesPerView: Math.min(categories.length, 3), spaceBetween: 28 },
          }}
          className="category_slider_refined"
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat.categoryId}>
              <div
                className="category_card_refined"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/category/${cat.categoryId}/${toSlug(cat.categoryName)}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    navigate(`/category/${cat.categoryId}/${toSlug(cat.categoryName)}`);
                  }
                }}
                aria-label={`Xem sản phẩm danh mục ${cat.categoryName}`}
              >
                <div className="category_image">
                  <img
                    src={getImageSrc(cat?.image, cat?.categoryName)}
                    alt={cat.categoryName}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_IMAGE;
                    }}
                  />
                </div>

                <div className="category_content">
                  <h3>{cat.categoryName}</h3>
                  <div className="underline"></div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .category_section_refined {
          background: #faf7f3;
          padding: 70px 0 64px;
        }

        .category_title_refined {
          font-size: 30px;
          font-weight: 800;
          color: #3b2f2f;
          letter-spacing: 0.3px;
          text-transform: uppercase;
          position: relative;
        }

        .category_title_refined::after {
          content: "";
          position: absolute;
          bottom: -12px;
          left: 50%;
          transform: translateX(-50%);
          width: 55px;
          height: 4px;
          background: #c47a2c;
          border-radius: 2px;
        }

        .category_card_refined {
          background: transparent;      /* bỏ nền trắng */
          border-radius: 18px;
          overflow: hidden;
          box-shadow: none;             /* bỏ bóng của card trắng */
          transition: .28s ease;
          cursor: pointer;
          width: 260px;                 /* cố định bề ngang cho cân đối */
          min-height: 250px;            /* chiều cao tối thiểu đồng đều */
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(0,0,0,0.06); /* viền rất nhẹ để tách khỏi nền */
          text-overflow: clip;          /* bỏ ... nếu bị kế thừa */
        }

        .category_card_refined:hover {
          transform: translateY(-7px);
          box-shadow: 0 10px 18px rgba(0,0,0,0.10);
          border-color: rgba(0,0,0,0.10);
        }

        /* ✅ Ảnh đều & đẹp hơn */
        .category_image {
          width: 100%;
          height: 170px;                /* ảnh cao hơn chút cho cân đối */
          background: transparent;      /* bỏ nền trắng */
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          border-top-left-radius: 18px;
          border-top-right-radius: 18px;
        }

        .category_image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .25s ease;
        }

        .category_card_refined:hover img {
          transform: scale(1.02);
        }

        .category_content {
          padding: 16px 12px 18px;
          text-align: center;
        }

        .category_content h3 {
          margin: 0;
          font-size: 17px;
          font-weight: 700;
          color: #3b2f2f;
          letter-spacing: 0.4px;
          transition: .25s ease;
          white-space: normal;          /* cho phép xuống dòng */
          overflow: visible;            /* không ẩn text */
          text-overflow: clip;          /* bỏ dấu ... */
          display: block;
          line-height: 1.3;
        }

        .category_card_refined:hover h3 {
          color: #b06a25;
        }

        .underline {
          width: 28px;
          height: 3px;
          background: #e5d5c3;
          margin: 10px auto 0;
          border-radius: 10px;
          transition: .25s ease;
        }

        .category_card_refined:hover .underline {
          background: #c47a2c;
        }

        /* Ẩn pagination (các dấu chấm ...) */
        .category_slider_refined .swiper-pagination {
          display: none !important;
        }

        /* Navigation */
        .category_slider_refined .swiper-button-next,
        .category_slider_refined .swiper-button-prev {
          color: #c47a2c;
          opacity: 0.85;
        }
        .category_slider_refined .swiper-button-next:hover,
        .category_slider_refined .swiper-button-prev:hover {
          opacity: 1;
        }

        /* Bảo đảm căn giữa khi số item ít */
        .category_slider_refined .swiper-wrapper {
          justify-content: center;      /* canh giữa tổng thể */
          gap: 0;                       /* để spaceBetween của Swiper quản lý khoảng cách */
        }
        .category_slider_refined .swiper-slide {
          display: flex;
          justify-content: center;      /* canh giữa card trong slide */
        }

        /* Không cần vị trí pagination khi đã ẩn */
      `}</style>
    </section>
  );
};

export default Category;
