import { createContext, useState, useEffect } from "react";

export const FavouriteContext = createContext();

export function FavouriteProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFav = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(storedFav);
  }, []);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (product) => {
    const exists = favourites.some((item) => item.id === product.id);

    if (exists) {
      setFavourites(favourites.filter((item) => item.id !== product.id));
    } else {
      setFavourites([...favourites, product]);
    }
  };

  return (
    <FavouriteContext.Provider value={{ favourites, toggleFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
}
