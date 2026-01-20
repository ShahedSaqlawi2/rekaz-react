import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import defaultImage from "../../assets/defaultImage.jpg";
import AddCart from "../ProductsPages/AddCart";

function ProductDetailsPage({
  SetproductsCard,
  productsCard,
  SetproductsFav,
  productsFav,
  product,
}) {
  const parms = useParams();
  const productId = parms.id;
  const [produtDetails, setProductDestails] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/?id=${productId}`)
      .then((res) => {
        setProductDestails(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <section className="SectionPadding products">
        <div className="container">
          {produtDetails.map((product) => (
            <div className="row align-items-center" key={product.id}>
              <div className="col-12">
                <nav aria-label="breadcrumb m-0">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <NavLink to="/">الرئيسية</NavLink>
                    </li>
                    <li className="breadcrumb-item">
                      <NavLink to="/Products">المنتجات</NavLink>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      {product.name}
                    </li>
                  </ol>
                </nav>
              </div>
              <div className="col-lg-6 col-md-5">
                <div className="productImage">
                  {product.productImage != "" ? (
                    <img
                      src={product.productImage}
                      alt=""
                      className="img-fluid w-100"
                    />
                  ) : (
                    <img src={defaultImage} alt="" className="img-fluid" />
                  )}
                </div>
              </div>
              <div className="col-lg-6 col-md-7">
                <div className="producCard d-flex flex-column gap-3 align-items-start">
                  <h2>{product.name}</h2>
                  <div className="d-flex gap-2">
                    <div className="price">
                      <span>{product.price}JD</span>
                    </div>
                    {product.oldPrice != "" ? (
                      <div className="Oldprice">
                        <span>{product.oldPrice}JD</span>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                  {product.longDesc != "" ? (
                    <div className="d-flex flex-column gap-3">
                      <h4>وصف المنتج</h4>
                      <p>{product.longDesc}</p>
                    </div>
                  ) : (
                    ""
                  )}
                  {product.qty > 0 ? (
                    <p>
                      باقي في المخزن :<span>{product.qty}</span>
                    </p>
                  ) : (
                    ""
                  )}
                  {product.categry != "" ? (
                    <div className="d-flex align-items-center gap-3">
                      <h4>فئة المنتج :</h4>
                      <p>{product.categry}</p>
                    </div>
                  ) : (
                    ""
                  )}
                  <AddCart
                    product={product}
                    SetproductsCard={SetproductsCard}
                    productsCard={productsCard}
                    SetproductsFav={SetproductsFav}
                    productsFav={productsFav}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default ProductDetailsPage;
