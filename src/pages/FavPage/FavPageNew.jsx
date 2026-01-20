import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import FavCard from "./FavCard";
import { toast } from "react-toastify";
import NoData from "../../components/NoData";

function FavPage({
  SetproductsFav,
  productsFav,
  SetproductsCard,
  productsCard,
}) {
  console.log(productsFav);
  useEffect(() => {
    if (productsFav.length === 0) {
      localStorage.removeItem("productsFav");
    } else {
      localStorage.setItem("productsFav", JSON.stringify(productsFav));
    }
  }, [productsFav]);

  const favEmpty = () => {
    toast.success(`تم افراغ المفضلة `, {
      position: "top-center",
    });
    localStorage.removeItem("productsFav");
    SetproductsFav([]);
  };

  return (
    <>
      <section className="SectionPadding">
        <div className="container">
          <nav aria-label="breadcrumb m-0">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <NavLink to="/">الرئيسية</NavLink>
              </li>

              <li className="breadcrumb-item active" aria-current="page">
                المفضلة
              </li>
            </ol>
          </nav>
          {productsFav.length > 0 ? (
            <>
              <div className="d-flex justify-content-between align-items-center">
                <div class="">
                  <h2>المفضلة( {productsFav.length} منتج)</h2>
                </div>
                {productsFav.length > 1 ? (
                  <button className="blueBtn" onClick={() => favEmpty()}>
                    افراغ المفضلة
                  </button>
                ) : (
                  ""
                )}
              </div>
              <div className="cardBox  mt-md-5 mt-3">
                <div class="row rowGap">
                  {productsFav.map((product) => (
                    <FavCard
                      key={product.id}
                      SetproductsCard={SetproductsCard}
                      product={product}
                      SetproductsFav={SetproductsFav}
                      productsCard={productsCard}
                      productsFav={productsFav}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="row rowGap">
                <div className="col-12">
                  <div className="cardBox d-flex justify-content-center flex-column gap-3 align-items-center">
                    <NoData
                      text="لا يوجد عناصر في المفضلة حتى الان
"
                    />

                    <NavLink to="/Products" className="blueBtn">
                      العوده الي المنتجات
                    </NavLink>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default FavPage;
