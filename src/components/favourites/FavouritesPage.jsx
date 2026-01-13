import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavouriteContext } from "../../context/FavouriteContext";
import Header from "../header/Head";
import Foot_sec from "../footer/Foot";

function FavouritesPage() {
  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  return (
    <>
      <Header />
      <div className="container my-4">
        <h2 className="text-center text-danger fw-bold mb-4">❤️ My Wishlist</h2>

        {favourites.length === 0 ? (
          <h4 className="text-center text-secondary">
            No favourite products yet!
          </h4>
        ) : (
          <div className="row">
            {favourites.map((item) => (
              <div className="col-md-4 mb-3" key={item.id}>
                <div
                  className="card fav-div d-flex flex-column"
                  style={{ width: "18rem", minHeight: "400px" }}
                >
                  <img
                    src={item.images}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.title}</h5>

                    <p className="card-text flex-grow-1">{item.description}</p>

                    <Link
                      className="btn btn-primary w-100 mb-2"
                      to={`/product/${item.id}`}
                    >
                      View Details
                    </Link>

                    <button
                      className="btn btn-danger w-100"
                      onClick={() => toggleFavourite(item)}
                    >
                      ❌ Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Foot_sec />
    </>
  );
}

export default FavouritesPage;
