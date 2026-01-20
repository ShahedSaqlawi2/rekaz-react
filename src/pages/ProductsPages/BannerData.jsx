import React from "react";
import productBanner from "../../assets/productBanner.jpg";

function BannerData() {
  return (
    <section
      className="Banner swiperImage flex-column d-flex justify-content-center align-items-center gap-3"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0, 51, 102, 0.8) -100%, rgba(0, 51, 102, 0.6) 0%)
        ,url(${productBanner})`,
      }}
    >
      <div className="container">
        <div className="text-center flex-column d-flex justify-content-center align-items-center gap-3">
          <h1>المنتجات</h1>
          <h2>
            مجموعة مختارة من الأدوات والمواد التعليمية المصممة خصيصاً لدعم تعلم
            ونمو طفلك
          </h2>
        </div>
      </div>
    </section>
  );
}

export default BannerData;
