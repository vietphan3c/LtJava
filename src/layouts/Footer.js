import React from 'react'
import { IonIcon } from '@ionic/react'
import {
  logoFacebook,
  logoInstagram,
  logoTwitter,
  logoYoutube,
  call,
  mail,
  location,
} from 'ionicons/icons'

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5 border-top border-secondary shadow-coffee">
      <div className="container">
        <div className="row g-4 text-center text-md-start align-items-start">
          {/* 🟤 Cột 1: Giới thiệu */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-uppercase mb-3 text-warning">☕ DINI Coffee</h5>
            <p className="text-secondary small lh-lg">
              DINI Coffee mang đến hương vị cà phê nguyên chất, thơm ngon và đậm đà.
              Mỗi tách cà phê là một khoảnh khắc tận hưởng yên bình và cảm hứng sáng tạo.
            </p>
          </div>

          {/* 🟤 Cột 2: Liên hệ */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-uppercase mb-3 text-warning">Liên hệ</h5>
            <ul className="list-unstyled small lh-lg text-secondary">
              <li className="d-flex align-items-start justify-content-center justify-content-md-start">
                <IonIcon icon={location} className="me-2 text-warning mt-1" />
                <span>123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="d-flex align-items-start justify-content-center justify-content-md-start">
                <IonIcon icon={call} className="me-2 text-warning mt-1" />
                <span>0909 123 456</span>
              </li>
              <li className="d-flex align-items-start justify-content-center justify-content-md-start">
                <IonIcon icon={mail} className="me-2 text-warning mt-1" />
                <span>hello@coffeehaven.vn</span>
              </li>
            </ul>
          </div>

          {/* 🟤 Cột 3: Mạng xã hội */}
          <div className="col-md-4 mb-4 text-center text-md-end">
            <h5 className="fw-bold text-uppercase mb-3 text-warning">Kết nối</h5>
            <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-4">
              {[
                { icon: logoFacebook, link: 'https://facebook.com' },
                { icon: logoInstagram, link: 'https://instagram.com' },
                { icon: logoTwitter, link: 'https://twitter.com' },
                { icon: logoYoutube, link: 'https://youtube.com' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-light transition-coffee"
                  style={{
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffc107')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#f8f9fa')}
                >
                  <IonIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 🟤 Dòng bản quyền */}
        <hr className="border-secondary opacity-50 mt-4" />
        <p className="text-center mb-0 small text-secondary">
          © {new Date().getFullYear()}{' '}
          <span className="text-warning fw-semibold">DINI Coffee</span> — Hương vị của sự tận hưởng.
        </p>
      </div>
    </footer>
  )
}

export default Footer
