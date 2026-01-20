import React from "react";
import logo from "../assets/footer.svg";
import { NavLink } from "react-router-dom";
function Footer() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="row rowGap">
              <div className="col-lg-3 col-12">
                <div className="footer-about d-flex flex-column gap-3 align-items-start">
                  <img src={logo} alt="footer" className="img-fluid" />
                  <p>
                    نحن ملتزمون بتقديم تعليم عالي الجودة يساعد الأطفال على النمو
                    والتطور في بيئة آمنة ومحفزة
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="footer-links">
                  <ul className="list-unstyled d-flex flex-column mb-0 gap-2 p-0">
                    <li>
                      <NavLink to="/"> الرئيسية</NavLink>
                    </li>
                    <li>
                      <NavLink to="/Products">المنتجات</NavLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="footer-contact d-flex flex-column gap-12">
                  <h3>معلومات الاتصال</h3>
                  <ul className="list-unstyled d-flex flex-column mb-0 gap-2 p-0 contactRekaz">
                    <li className="d-flex align-items-center gap-2">
                      الرياض، المملكة العربية السعودية
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <NavLink to="tel:+966 502887758">+966 502887758</NavLink>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <NavLink to="mailto:info@rikaz.online">
                        info@rikaz.online
                      </NavLink>
                    </li>
                  </ul>
                  <div className="footer-hours d-flex flex-column gap-12">
                    <h3>ساعات العمل</h3>
                    <p className="d-flex align-items-center gap-2">
                      الأحد إلى الخميس 10 صباحاً - 7 مساءً
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom d-flex align-items-center justify-content-center">
            <p>© 2026 مركز ركاز المستقبل للتأهيل جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
