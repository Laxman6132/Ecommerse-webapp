import { useState, useContext } from "react";
import Header from "../header/Head";
import Foot_sec from "../footer/Foot";
import { Cart_Page } from "../../context/CartContext";

function Checkout() {
  const { cart } = useContext(Cart_Page);
  const [method, setMethod] = useState("card");

  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const [upi, setUpi] = useState("");

  const handlePayment = () => {
    const productNames = cart.map((item) => item.product.title).join(", ");
    alert(`🎉 Order Successful!  
📦 We will deliver "${productNames}" within 3 days.`);
  };

  return (
    <>
      <Header />

      <div className="container mt-4">
        <h2 className="fw-bold mb-3">Checkout</h2>
        <hr />

        <div className="card p-4 shadow mb-4">
          <h5>🛍️ Your Order</h5>
          {cart.length === 0 ? (
            <p className="text-danger">Your cart is empty.</p>
          ) : (
            <ul className="list-group">
              {cart.map((item) => (
                <li
                  key={item.product.id}
                  className="list-group-item d-flex justify-content-between"
                >
                  {item.product.title} x {item.quantity}
                  <strong>₹{item.product.price * item.quantity}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mb-4">
          <h5>Select Payment Method:</h5>

          <div className="d-flex gap-3 mt-2">
            <button
              className={`btn ${
                method === "card" ? "btn-dark" : "btn-outline-dark"
              }`}
              onClick={() => setMethod("card")}
            >
              💳 Card Payment
            </button>

            <button
              className={`btn ${
                method === "gpay" ? "btn-dark" : "btn-outline-dark"
              }`}
              onClick={() => setMethod("gpay")}
            >
              🟦 GPay / UPI
            </button>
          </div>
        </div>

        {method === "card" ? (
          <div className="card p-4 shadow">
            <h5 className="mb-3">Enter Card Details</h5>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Card Holder Name"
              value={cardDetails.name}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, name: e.target.value })
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Card Number"
              maxLength={16}
              value={cardDetails.number}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, number: e.target.value })
              }
            />

            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Expiry (MM/YY)"
                  value={cardDetails.expiry}
                  onChange={(e) =>
                    setCardDetails({ ...cardDetails, expiry: e.target.value })
                  }
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="CVV"
                  maxLength={3}
                  value={cardDetails.cvv}
                  onChange={(e) =>
                    setCardDetails({ ...cardDetails, cvv: e.target.value })
                  }
                />
              </div>
            </div>

            <button
              className="btn btn-success w-100 mt-2"
              onClick={handlePayment}
            >
              Pay Securely
            </button>
          </div>
        ) : (
          <div className="card p-4 shadow">
            <h5 className="mb-3">GPay / UPI Payment</h5>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter UPI ID (example@okicici)"
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
            />

            <button className="btn btn-primary w-100" onClick={handlePayment}>
              Request Payment
            </button>

            <p className="mt-3 text-muted small">
              ✔ You will receive a payment request in your Google Pay app.
            </p>
          </div>
        )}
      </div>

      <Foot_sec />
    </>
  );
}

export default Checkout;
