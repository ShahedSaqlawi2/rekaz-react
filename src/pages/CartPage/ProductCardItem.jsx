import React from "react";
import { NavLink } from "react-router-dom";
import defaultImage from "../../assets/defaultImage.jpg";
import { deleteFromCart } from "../../../JS/addCart.js";
import AddCart from "../ProductsPages/AddCart";
function ProductCardItem({
  product,
  SetproductsCard,
  productsCard,
  SetproductsFav,
  productsFav,
}) {
  return (
    <div className="itemProduct d-flex align-items-center justify-content-between justify-content-lg-center gap-lg-4 gap-3">
      <div className="d-flex align-items-center gap-3 w-100 justify-content-between justify-content-lg-center">
        <div className="itemsCardImage position-relative">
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

          <span className="cart-count">{product.qtyInCart}</span>
        </div>

        <div className="d-flex flex-lg-row flex-column w-100 justify-content-between gap-3">
          <div className="d-flex gap-4 align-items-center w-100 justify-content-between ">
            <NavLink to={`/products/${product.id}`}>
              <h4>{product.name}</h4>
            </NavLink>
            <div className="price">
              <span>{product.price} JD</span>
            </div>
          </div>
          <AddCart
            product={product}
            SetproductsCard={SetproductsCard}
            productsCard={productsCard}
            SetproductsFav={SetproductsFav}
            productsFav={productsFav}
          />

          <div
            className="delete"
            onClick={() => deleteFromCart(product.id, SetproductsCard)}
          >
            <i className="fa-solid fa-trash"></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCardItem;
