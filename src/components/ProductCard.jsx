
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const category = product.category?.toLowerCase();

  const rating =
    category === "speakers"
      ? "4.5"
      : category === "headphones"
      ? "4.3"
      : category === "earphones"
      ? "5.0"
      : "—";

  return (
    <div className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-card-info">
        <span className="product-category">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <p>{product.description}</p>

        <Link
          to={`/product/${product.id}`}
          className="product-card-button"
        >
          SEE PRODUCT
        </Link>
      </div>

      <div className="product-card-rating">
        <span className="rating-label">CUSTOMER RATING</span>

        <div className="rating-stars">★★★★★</div>

        <div className="rating-number">{rating} / 5</div>
      </div>
    </div>
  );
}

export default ProductCard;
