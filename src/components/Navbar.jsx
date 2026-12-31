
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          audiophile
        </Link>

        <nav className="navbar-links">
          <Link to="/">HOME</Link>
          <Link to="/category/headphones">HEADPHONES</Link>
          <Link to="/category/speakers">SPEAKERS</Link>
          <Link to="/category/earphones">EARPHONES</Link>
        </nav>

        <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
          🛒
        </Link>
      </div>
    </header>
  );
}

export default Navbar;