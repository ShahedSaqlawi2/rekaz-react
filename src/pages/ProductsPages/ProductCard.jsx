import { NavLink } from "react-router-dom";
import defaultImage from "../../assets/defaultImage.jpg";
import AddCart from "./AddCart";
function ProductCard({
  product,
  SetproductsCard,
  productsCard,
  productsFav,
  SetproductsFav,
}) {
  return (
    <>
      <div className="col-lg-4 col-md-6">
        <div className="card producCard d-flex flex-column gap-3">
          <div className="productImageCard">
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
          <NavLink to={`/Products/${product.id}`} className="productName">
            <h2>{product.name}</h2>
          </NavLink>
          <div className="productDesc">
            <p>{product.shortDesc}</p>
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <span>{product.price} JD</span>
          </div>
          <AddCart
            product={product}
            SetproductsCard={SetproductsCard}
            productsCard={productsCard}
            SetproductsFav={SetproductsFav}
            productsFav={productsFav}
          />
        </div>
      </div>
    </>
  );
}

export default ProductCard;
