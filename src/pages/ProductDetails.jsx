
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  if (!product) {
    return <h2 className="product-not-found">Product not found.</h2>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <main className="product-details">
      <div className="product-back">
        <Link to="/">Go Back</Link>
      </div>

      <section className="product-detail-container">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          {product.isNew && <span className="new-label">NEW PRODUCT</span>}

          <h1>{product.name}</h1>

          <p>{product.description}</p>

          <h3>${product.price.toLocaleString("en-US")}</h3>

          <div className="product-purchase">
            <div className="quantity-control">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity((q) => q + 1)}>
                +
              </button>
            </div>

            <button
              className="add-cart-button"
              onClick={handleAddToCart}
            >
              {added ? "ADDED TO CART ✓" : "ADD TO CART"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
