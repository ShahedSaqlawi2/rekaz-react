import ProductsSection from "./ProductsSection";
import BannerData from "./BannerData";
function AllProductPage({
  products,
  SetproductsCard,
  productsCard,
  SetproductsFav,
  productsFav,
}) {
  return (
    <>
      <BannerData />

      <ProductsSection
        products={products}
        SetproductsCard={SetproductsCard}
        productsCard={productsCard}
        SetproductsFav={SetproductsFav}
        productsFav={productsFav}
      />
    </>
  );
}

export default AllProductPage;
