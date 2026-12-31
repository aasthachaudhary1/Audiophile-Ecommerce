
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Home.css";

function Home() {
  const featuredProducts = products.filter((product) => product.isNew);

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span>NEW PRODUCT</span>

          <h1>XX99 MARK II HEADPHONES</h1>

          <p>
            Experience natural, lifelike audio and exceptional
            build quality made for passionate music lovers.
          </p>

          <Link to="/product/xx99-mark-two" className="hero-button">
            SEE PRODUCT
          </Link>
        </div>
      </section>

      <section className="home-categories">
        <h2>SHOP BY CATEGORY</h2>

        <div className="category-grid">
          <Link to="/category/headphones" className="category-box">
            <span>HEADPHONES</span>
            <small>SHOP NOW →</small>
          </Link>

          <Link to="/category/speakers" className="category-box">
            <span>SPEAKERS</span>
            <small>SHOP NOW →</small>
          </Link>

          <Link to="/category/earphones" className="category-box">
            <span>EARPHONES</span>
            <small>SHOP NOW →</small>
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <h2>NEW ARRIVALS</h2>

        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <section className="home-about">
        <div>
          <h2>BRINGING YOU THE BEST AUDIO GEAR</h2>

          <p>
            Located at the heart of New York City, Audiophile is
            the premier store for high-end headphones, earphones
            and speakers. We have a large showroom and luxury
            demonstration rooms available for you to browse and
            experience a wide range of our products.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900"
            alt="Music and audio experience"
          />
        </div>
      </section>
    </main>
  );
}

export default Home;
