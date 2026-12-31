
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <h1>YOUR CART</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty.</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="continue-shopping">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>${item.price.toLocaleString("en-US")}</p>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, Math.max(1, item.quantity - 1))
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>SUMMARY</h2>

            <div className="cart-total">
              <span>TOTAL</span>
              <strong>${total.toLocaleString("en-US")}</strong>
            </div>

            <Link to="/checkout" className="checkout-button">
              CHECKOUT
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
