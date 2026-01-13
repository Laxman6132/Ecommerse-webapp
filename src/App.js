import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Products from "./components/products/Products";
import Product_details from "./components/product_details/Product_detail";
import Cart from "./components/cart/Cart";
import { CartProvider } from "./context/CartContext";
import LoginForm from "./components/login/Login";
import { FavouriteProvider } from "./context/FavouriteContext";
import FavouritesPage from "./components/favourites/FavouritesPage";
import Checkout from "./components/checkout/Checkout";

function Application() {
  const [user, setUser] = useState();
  return (
    <>
      <CartProvider>
        <FavouriteProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Products />} />
              <Route path="/product/:id" element={<Product_details />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="favourites" element={<FavouritesPage />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </Router>
        </FavouriteProvider>
      </CartProvider>
    </>
  );
}

export default Application;
