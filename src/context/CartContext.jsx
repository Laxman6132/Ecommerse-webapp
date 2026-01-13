import { createContext, useState } from "react";

const Cart_Page = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (product) => {
    setCart((cart) => {
      const existingItem = cart.find((item) => item.product.id === product.id);

      if (existingItem) {
        return cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...cart, { product, quantity: 1 }];
    });
  };

  return (
    <Cart_Page.Provider value={{ cart, setCart, addItem }}>
      {children}
    </Cart_Page.Provider>
  );
};

export { Cart_Page, CartProvider };
