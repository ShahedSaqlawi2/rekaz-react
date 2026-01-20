import { useEffect } from "react";
import {
  addToCart,
  decreaseQty,
  increaseQty,
  deleteFromCart,
} from "../../../JS/addCart.js";
import minus from "../../assets/minus.svg";
import plus from "../../assets/plus.svg";
import { useLocation } from "react-router-dom";
function AddCart({
  product,
  SetproductsCard,
  productsCard,
  SetproductsFav,
  productsFav,
}) {
  const location = useLocation();
  const currentPath = location.pathname;
  const qtyCart = productsCard.find((item) => item.id === product.id);
  const FavItem = productsFav.find((item) => item.id === product.id);

  useEffect(() => {
    if (productsFav.length === 0) {
      localStorage.removeItem("productsFav");
    } else {
      localStorage.setItem("productsFav", JSON.stringify(productsFav));
    }
  }, [productsFav]);

  useEffect(() => {
    if (productsCard.length === 0) {
      localStorage.removeItem("productsCard");
    } else {
      localStorage.setItem("productsCard", JSON.stringify(productsCard));
    }
  }, [productsCard]);

  return (
    <>
      <div className="d-flex align-items-center gap-3 Quantiy">
        {qtyCart && (
          <>
            <h4>الكمية:</h4>
            <div className="d-flex align-items-center gap-2 QtyData">
              <img
                src={plus}
                alt="Plus"
                className={`img-fluid ${
                  product.qty > qtyCart.qtyInCart ? "" : "disabled"
                }`}
                onClick={() => increaseQty(product, SetproductsCard)}
              />
              <p>{qtyCart.qtyInCart}</p>
              <img
                src={minus}
                alt="Minus"
                className="img-fluid"
                onClick={() =>
                  qtyCart.qtyInCart > 1
                    ? decreaseQty(product, SetproductsCard)
                    : deleteFromCart(product.id, SetproductsCard)
                }
              />
            </div>
          </>
        )}
      </div>

      <div className="d-flex align-items-center gap-3">
        {currentPath !== "/cart" &&
          (product.qty > 0 ? (
            <button
              className={`blueBtn d-flex align-items-center gap-2 
               ${qtyCart?.qtyInCart > 0 ? "disabled" : ""}
              `}
              onClick={() => addToCart(product, SetproductsCard)}
            >
              <i className="fa-solid fa-cart-shopping"></i>
              إضافة للسلة
            </button>
          ) : (
            <div className="NOqty">
              <p>نفذ هذا المنتج</p>
            </div>
          ))}
        {currentPath !== "/fav" && currentPath !== "/cart" && (
          <div
            className={`addToFav favIcon ${FavItem ? "active" : ""}`}
            onClick={() => {
              if (!FavItem) {
                addToCart(product, SetproductsFav);
              } else {
                deleteFromCart(product.id, SetproductsFav);
              }
            }}
          >
            <i className="fa-solid fa-heart"></i>
          </div>
        )}
      </div>
    </>
  );
}

export default AddCart;
