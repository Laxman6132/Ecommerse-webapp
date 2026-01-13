import { useContext } from "react";
import Header from "../header/Head";
import Foot_sec from "../footer/Foot";
import { Cart_Page } from "../../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, setCart } = useContext(Cart_Page);
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const increment = (index) => {
    const updated = [...cart];
    updated[index].quantity += 1;
    setCart(updated);
  };

  const decrement = (index) => {
    const updated = [...cart];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setCart(updated);
    }
  };

  return (
    <>
      <Header />

      <div className="container mt-4">
        <h3>🛒 Your Cart</h3>
        <hr />

        {cart.length === 0 ? (
          <h5 className="text-muted">No items in cart.</h5>
        ) : (
          <div className="row g-5">
            {" "}
            {/* Reduced gap */}
            {cart.map((item, index) => (
              <div className="col-md-3 col-sm-6" key={index}>
                <div
                  className="card shadow-sm mx-auto"
                  style={{ height: "380px", width: "100%" }}
                >
                  <img
                    src={item.product.images}
                    className="card-img-top"
                    alt={item.product.title}
                    style={{ height: "160px", objectFit: "cover" }}
                  />

                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title text-truncate">
                        {item.product.title}
                      </h5>

                      <p
                        className="card-text"
                        style={{
                          height: "48px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.product.description}
                      </p>
                    </div>

                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-outline-danger rounded-circle"
                          onClick={() => decrement(index)}
                        >
                          −
                        </button>

                        <span className="fw-bold">{item.quantity}</span>

                        <button
                          className="btn btn-outline-success rounded-circle"
                          onClick={() => increment(index)}
                        >
                          +
                        </button>
                      </div>

                      <h6 className="text-success mt-2">
                        ₹{item.product.price * item.quantity}
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="container mb-4">
        <div className="d-flex justify-content-end align-items-center gap-3 pt-3">
          <div>Total Price = ₹{total}</div>

          <Link to="/checkout" className="btn btn-primary btn-lg">
            Proceed to checkout
          </Link>
        </div>
      </div>

      <Foot_sec />
    </>
  );
}

export default Cart;
