import ProductCard from "./ProductCard";
import { NavLink } from "react-router-dom";
import NoData from "../../components/NoData";
import SearchSection from "./SearchSection";
import Category from "./Category";
import { useEffect, useState } from "react";
function ProductsSection({
  products,
  SetproductsCard,
  productsCard,
  productsFav,
  SetproductsFav,
}) {
  const [searchData, setsearchData] = useState([]);
  const [category, setCategory] = useState([]);

  useEffect(() => {
    setsearchData(products);
  }, [products, category]);

  return (
    <>
      <section className="SectionPadding products">
        <div className="container">
          <div className="row rowGap">
            <div className="col-12">
              <nav aria-label="breadcrumb m-0">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <NavLink to="/">الرئيسية</NavLink>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    المنتجات
                  </li>
                </ol>
              </nav>
            </div>
            <SearchSection setsearchData={setsearchData} products={products} />
            <div className="col-lg-3 ">
              <Category
                setsearchData={setsearchData}
                products={products}
                category={category}
                setCategory={setCategory}
              />
            </div>
            <div className="col-lg-9 ">
              <div className="row rowGap">
                {searchData.length != 0 ? (
                  searchData.map((product) => (
                    <ProductCard
                      key={product.id}
                      SetproductsCard={SetproductsCard}
                      product={product}
                      productsCard={productsCard}
                      SetproductsFav={SetproductsFav}
                      productsFav={productsFav}
                    />
                  ))
                ) : (
                  <NoData text="ليس هناك منتجات " />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsSection;
