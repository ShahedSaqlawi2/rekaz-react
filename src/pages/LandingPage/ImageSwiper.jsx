import React from "react";
import swiperImage from "../../assets/SECTION-27.svg";
import { NavLink } from "react-router-dom";

function ImageSwiper() {
  return (
    <section
      className="swiperImage d-flex align-items-center justify-content-center gap-md-4 gap-3 flex-column"
      style={{
        backgroundImage: `url(${swiperImage})`,
      }}
    >
      <h1>ركاز المستقبل للتأهيل</h1>
      <h3>
        نوفر بيئة تعليمية متميزة تجمع بين الأصالة والحداثة لتنمية قدرات أطفالكم
        وإعدادهم لمستقبل مشرق
      </h3>
      <NavLink to="/Products" className="greenBtn">
        عرض جميع المنتجات
      </NavLink>
    </section>
  );
}

export default ImageSwiper;
