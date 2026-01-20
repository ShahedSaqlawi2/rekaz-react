import React, { useEffect } from "react";
import ProductCardItem from "../CartPage/ProductCardItem";
import Price from "../CartPage/Price";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import NoData from "../../components/NoData";

function Cart({
  productsCard,
  price,
  SetproductsCard,
  SetproductsFav,
  productsFav,
}) {
  console.log(productsCard);

  const cartEmpty = () => {
    toast.success(`تم افراغ السله `, {
      position: "top-center",
    });
    localStorage.removeItem("productsCard");
    SetproductsCard([]);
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
                سلة المنتجات
              </li>
            </ol>
          </nav>
          {productsCard.length > 0 ? (
            <>
              <h1>سلة المنتجات</h1>

              <div className="row rowGap mt-3">
                <div className="col-md-8">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="">
                      <h2>المنتجات( {productsCard.length} منتج)</h2>
                    </div>
                    {productsCard.length > 1 ? (
                      <button className="blueBtn" onClick={() => cartEmpty()}>
                        افراغ السلة
                      </button>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="cardBox  mt-lg-4 mt-3">
                    {productsCard.map((product) => (
                      <ProductCardItem
                        key={product.id}
                        product={product}
                        SetproductsCard={SetproductsCard}
                        productsCard={productsCard}
                        SetproductsFav={SetproductsFav}
                        productsFav={productsFav}
                      />
                    ))}
                  </div>
                </div>
                <div className="col-md-4">
                  <Price price={price} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="row rowGap">
                <div className="col-12">
                  <div className="cardBox d-flex justify-content-center flex-column gap-3 align-items-center">
                    <NoData text="لا يوجد منتجات في السلة حتى الان" />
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

export default Cart;
