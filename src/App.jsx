import { Routes, Route, Router } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import AllProductPage from "./pages/ProductsPages/AllProductPage";
import LandingPage from "./pages/LandingPage/LandingPage";
import Error from "./pages/ErrorPage/Error";
import Cart from "./pages/CartPage/Cart";
import ProductDetailsPage from "./pages/ProductsPages/ProductDetailsPage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ToastContainer } from "react-toastify";
import "../src/style/App.css";
import "../src/style/media.css";
import FavPage from "./pages/FavPage/FavPageNew";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/products")
      .then((res) => {
        setProducts(res.data);
        console.log(res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  const [productsCard, SetproductsCard] = useState(() => {
    return JSON.parse(localStorage.getItem("productsCard")) || [];
  });

  const [productsFav, SetproductsFav] = useState(() => {
    return JSON.parse(localStorage.getItem("productsFav")) || [];
  });
  const total = productsCard.reduce(
    (acc, product) => acc + product.price * product.qtyInCart,
    0
  );

  return (
    <>
      <Header count={productsCard.length} FavCount={productsFav.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                products={products}
                SetproductsCard={SetproductsCard}
                productsCard={productsCard}
                productsFav={productsFav}
                SetproductsFav={SetproductsFav}
              />
            }
          />
          <Route
            path="/Products"
            element={
              <AllProductPage
                products={products}
                SetproductsCard={SetproductsCard}
                productsCard={productsCard}
                SetproductsFav={SetproductsFav}
                productsFav={productsFav}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                productsCard={productsCard}
                price={total}
                SetproductsFav={SetproductsFav}
                productsFav={productsFav}
                SetproductsCard={SetproductsCard}
              />
            }
          />
          <Route
            path="/Products/:id"
            element={
              <ProductDetailsPage
                product={products}
                SetproductsCard={SetproductsCard}
                productsCard={productsCard}
                SetproductsFav={SetproductsFav}
                productsFav={productsFav}
              />
            }
          />
          <Route
            path="Fav"
            element={
              <FavPage
                product={products}
                SetproductsFav={SetproductsFav}
                productsFav={productsFav}
                SetproductsCard={SetproductsCard}
                productsCard={productsCard}
              />
            }
          />
          <Route path="*" element={<Error />} />
        </Routes>
      </main>
      <ToastContainer />

      <Footer />
    </>
  );
}

export default App;
