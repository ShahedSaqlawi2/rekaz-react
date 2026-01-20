import React from "react";
import ImageSwiper from "./ImageSwiper";
import AboutSection from "./AboutSection";
import LastProducts from "./LastProducts";
function LandingPage({
  products,
  SetproductsCard,
  productsCard,
  productsFav,
  SetproductsFav,
}) {
  return (
    <>
      <ImageSwiper />
      <AboutSection />
      {products.length != 0 ? (
        <LastProducts
          products={products}
          SetproductsCard={SetproductsCard}
          productsCard={productsCard}
          productsFav={productsFav}
          SetproductsFav={SetproductsFav}
        />
      ) : (
        ""
      )}
    </>
  );
}

export default LandingPage;
