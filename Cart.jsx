import { useState } from "react";
import { Link } from "react-router";

function Cart({ cart, onUpdateQty, onRemove, onClearCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^\d{9,10}$/.test(phone.trim())) {
      nextErrors.phone = "Phone number must be 9 to 10 digits.";
    }
    if (!pickupTime) {
      nextErrors.pickupTime = "Please choose a pickup time.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedOrder({
      name: name.trim(),
      time: pickupTime,
    });
    onClearCart();
    setName("");
    setPhone("");
    setPickupTime("");
  }

  // Check for a successful order BEFORE checking for an empty cart
  if (submittedOrder) {
    return (
      <section className="status-box success-box">
        <h1>Order Confirmed!</h1>
        <p className="thank-you-message">
          Thank you, {submittedOrder.name}! Your order will be ready at{" "}
          {submittedOrder.time}.
        </p>
        <Link to="/menu" className="btn btn-primary">
          Order More
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="status-box">
        <h1>Your cart is empty</h1>
        <p>Add some food or drinks from the menu to start your order.</p>
        <Link to="/menu" className="btn btn-primary">
          Go to Menu
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Your Cart</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <span className="cart-item-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3>{item.name}</h3>
                <p className="food-meta">${item.price.toFixed(2)} each</p>
              </div>
            </div>

            <div className="cart-item-controls">
              <button
                type="button"
                className="btn-qty"
                onClick={() => onUpdateQty(item.id, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
              >
                −
              </button>
              <span className="qty-value">{item.qty}</span>
              <button
                type="button"
                className="btn-qty"
                onClick={() => onUpdateQty(item.id, 1)}
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
            </div>

            <div className="cart-item-subtotal">
              ${(item.price * item.qty).toFixed(2)}
            </div>

            <button
              type="button"
              className="btn-remove"
              onClick={() => onRemove(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <span>Total:</span>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <h2>Order Details</h2>

        <div className="form-group">
          <label htmlFor="customer-name">Name</label>
          <input
            id="customer-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="customer-phone">Phone</label>
          <input
            id="customer-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 012345678"
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="pickup-time">Pickup time</label>
          <select
            id="pickup-time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select a time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && (
            <p className="error-text">{errors.pickupTime}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-lg">
          Place Order
        </button>
      </form>
    </section>
  );
}

export default Cart;
