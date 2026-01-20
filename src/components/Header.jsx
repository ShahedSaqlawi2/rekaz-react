import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import cart from "../assets/inline-center-wrap.svg";
import logo from "../assets/Group 139 (3).svg";
import btn from "../assets/btn.svg";
function Header({ count, FavCount }) {
  const [mood, setmood] = useState(
    () => localStorage.getItem("mood") || "light"
  );
  const changeMood = () => {
    setmood((prev) => (prev === "dark" ? "light" : "dark"));
  };
  useEffect(() => {
    if (mood === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    localStorage.setItem("mood", mood);
  }, [mood]);
  return (
    <header>
      <nav className="navbar navbar-expand-lg headerNavbar">
        <div className="container">
          <NavLink to="/" className="navbar-brand">
            <img src={logo} alt="" className="img-fluid" />
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            {mood === "dark" ? (
              <>
                <img src={btn} alt="" className="img-fluid" />
              </>
            ) : (
              <>
                <span className="navbar-toggler-icon"></span>
              </>
            )}
          </button>
          <div
            className="collapse navbar-collapse flex-row-reverse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav d-flex align-items-md-center align-items-start gap-3">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  الرئيسية
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Products" className="nav-link">
                  المنتجات
                </NavLink>
              </li>

              <li className="nav-item  fixedBtn">
                <NavLink to="/fav" className="nav-link ">
                  المفضلة
                  <span>({FavCount})</span>
                </NavLink>
                {/* <button onClick={() => setCOUNT(count + 1)}></button> */}
              </li>
              <li className="nav-item  fixedBtn">
                <NavLink to="/cart" className="nav-link cart ">
                  <img src={cart} alt="" className="img-fluid" />
                  <span className="cart-count">{count}</span>
                </NavLink>
              </li>

              <button className="blueBtn" onClick={() => changeMood()}>
                {mood === "light" ? "الوضع الليلي " : "الوضع النهاري"}
              </button>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
