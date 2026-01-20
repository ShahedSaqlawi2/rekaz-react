import ProductCard from "../ProductsPages/ProductCard";
import { NavLink } from "react-router-dom";

function LastProducts({
  products,
  SetproductsCard,
  productsCard,
  SetproductsFav,
  productsFav,
}) {
  return (
    <>
      <section className="Products SectionPadding">
        <div className="container">
          <div className="d-flex flex-column gap-md-5 gap-3 text-center">
            <h1>المنتجات</h1>
            <div className="row rowGap">
              {products.length > 3 ? (
                <div className="d-flex align-items-end justify-content-end">
                  <NavLink
                    to="/Products"
                    className="d-flex align-items-center gap-2 link"
                  >
                    جميع المنتجات
                    <i className="fa-solid fa-arrow-left"></i>
                  </NavLink>
                </div>
              ) : (
                ""
              )}
              {[...products]
                .reverse()
                .slice(0, 3)
                .map((items) => {
                  return (
                    <ProductCard
                      key={items.id}
                      product={items}
                      SetproductsCard={SetproductsCard}
                      productsCard={productsCard}
                      productsFav={productsFav}
                      SetproductsFav={SetproductsFav}
                    />
                  );
                })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LastProducts;
