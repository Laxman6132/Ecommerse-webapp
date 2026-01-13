import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import Header from "../header/Head";
import Foot_sec from "../footer/Foot";
import { FavouriteContext } from "../../context/FavouriteContext";
import "../products/Products.css";

function Products() {
  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    if (!query.trim()) return setFilteredProducts(products);

    setFilteredProducts(
      products.filter((product) => product.title.toLowerCase().includes(query))
    );
  };
  console.log(products.image);
  return (
    <>
      <Header />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3 gap-3">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
          />

          <select
            className="form-select w-25"
            onChange={(e) => {
              const selected = e.target.value;
              if (selected === "All") {
                setFilteredProducts(products);
              } else {
                setFilteredProducts(
                  products.filter((p) => p.category === selected)
                );
              }
            }}
          >
            <option value="All">All</option>
            <option value="vegetables">Vegetables</option>
            <option value="fruits">Fruits</option>
            <option value="groceries">Groceries</option>
          </select>
        </div>

        <div className="row">
          {filteredProducts.length === 0 ? (
            <p className="text-danger fw-bold">No products found</p>
          ) : (
            filteredProducts.map((product) => {
              console.log(product);
              const isFavourite = favourites.some(
                (fav) => fav.id === product.id
              );

              return (
                <div key={product.id} className="col-md-4 col-lg-3 mb-4">
                  <div className="card shadow-sm position-relative">
                    <img
                      src={product.images[0]}
                      className="card-img-top"
                      alt={product.title}
                      loading="lazy"
                      style={{ height: "200px", objectFit: "cover" }}
                    />

                    <div className="card-body">
                      <h5 className="card-title">{product.title}</h5>
                      <button
                        onClick={() => toggleFavourite(product)}
                        className="btn like"
                      >
                        {isFavourite ? "❤️" : "🤍"}
                      </button>
                      <p className="text-muted mb-1">{product.category}</p>
                      <p className="fw-bold text-success">₹{product.price}</p>

                      <Link
                        to={`/product/${product.id}`}
                        className="btn btn-dark w-100"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <Foot_sec />
    </>
  );
}

export default Products;
