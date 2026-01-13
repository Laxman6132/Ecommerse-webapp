import { Link } from "react-router-dom";
import { useContext } from "react";

import "../header/Head.css";
import { Cart_Page } from "../../context/CartContext";

function Header() {
  const { cart } = useContext(Cart_Page);

  const isLoggedIn = localStorage.getItem("auth") === "true";

  const handleLogout = () => {
    localStorage.setItem("auth", "false");
    window.location.reload();
  };

  return (
    <nav className=" new navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          🛒 Big Basket
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/favourites">
                Favourites
              </Link>
            </li>

            <li className="nav-item position-relative">
              <Link className="nav-link" to="/cart">
                Cart 🛍️
                {cart.length > 0 && (
                  <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                    {cart.length}
                  </span>
                )}
              </Link>
            </li>

            <li className="nav-item">
              {isLoggedIn ? (
                <button className="btn btn-danger ms-3" onClick={handleLogout}>
                  Logout
                </button>
              ) : (
                <Link className="nav-link login" to="/login">
                  Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
