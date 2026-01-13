import { useEffect, useState } from "react";
import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import Toast from "../toastMessage/Toast_message";

import Header from "../header/Head";
import Foot_sec from "../footer/Foot";
import { Cart_Page } from "../../context/CartContext";

function Product_details() {
  const { addItem } = useContext(Cart_Page);
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const [toast, setToast] = useState(false);
  const handleAddToCart = () => {
    addItem(product);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  useEffect(() => {
    fetch("http://localhost:8080/products")
      .then((res) => res.json())
      .then((data) => {
        const productData = data.products ? data.products : data;
        const selected = productData.find((p) => p.id == id);
        setProduct(selected);
      });
  }, [id]);

  if (!product) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <>
      <Header />
      <Toast message="✔ Added to cart!" show={toast} />

      <div className="container my-5">
        <Link to="/" className="btn btn-outline-secondary mb-4">
          ⬅ Back
        </Link>

        <div className="row">
          <div className="col-md-6">
            <img
              src={product.images}
              className="d-block w-100"
              alt={product.title}
              style={{
                height: "400px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </div>

          <div className="col-md-6">
            <h2>{product.title}</h2>
            <p className="text-muted">{product.category}</p>
            <h4 className="text-success">₹{product.price}</h4>

            <p className="mt-3">{product.description}</p>

            <p>
              ⭐ <strong>{product.rating}</strong> / 5
            </p>

            <button
              className="btn btn-success w-100 mt-3"
              onClick={handleAddToCart}
            >
              Add to Cart 🛒
            </button>
          </div>
        </div>

        <div className="mt-5">
          <h4>User Reviews</h4>
          <hr />

          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((review) => (
              <div key={review.id} className="border p-3 mb-2 rounded">
                <strong>{review.reviewerName}</strong> ⭐ {review.rating}
                <p>{review.comment}</p>
              </div>
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>

      <Foot_sec />
    </>
  );
}

export default Product_details;
