import { NavLink } from "react-router-dom";
import defaultImage from "../../assets/defaultImage.jpg";
import AddCart from "../ProductsPages/AddCart.jsx";
import { deleteFromCart } from "../../../JS/addCart.js";
function FavCard({
  product,
  SetproductsFav,
  SetproductsCard,
  productsCard,
  productsFav,
}) {
  return (
    <>
      <div className="col-12">
        <div className="favItem d-flex align-items-center gap-3 justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <div className="FavImage">
              {product.productImage != "" ? (
                <img src={product.productImage} alt="" className="img-fluid " />
              ) : (
                <img src={defaultImage} alt="" className="img-fluid" />
              )}
            </div>
            <div className="d-flex flex-column gap-2">
              <NavLink to={`/Products/${product.id}`} className="productName">
                <h2>{product.name}</h2>
              </NavLink>
              <p>الكمية: {product.qty}</p>
              <AddCart
                product={product}
                SetproductsCard={SetproductsCard}
                productsCard={productsCard}
                SetproductsFav={SetproductsFav}
                productsFav={productsFav}
              />
            </div>
          </div>

          <div
            className="addToFav favIcon active"
            onClick={() => deleteFromCart(product.id, SetproductsFav)}
          >
            <i class="fa-solid fa-heart"></i>
          </div>
        </div>
      </div>
    </>
  );
}

export default FavCard;
