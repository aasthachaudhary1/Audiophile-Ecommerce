
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <Link to="/" className="footer-logo">
            audiophile
          </Link>

          <nav className="footer-links">
            <Link to="/">HOME</Link>
            <Link to="/category/headphones">HEADPHONES</Link>
            <Link to="/category/speakers">SPEAKERS</Link>
            <Link to="/category/earphones">EARPHONES</Link>
          </nav>
        </div>

        <p className="footer-description">
          Audiophile is an all-in-one stop to fulfill your audio needs.
          We're a small team of music lovers and sound specialists
          dedicated to helping you get the most out of personal audio.
        </p>

        <div className="footer-bottom">
          <p>Copyright 2026. All Rights Reserved.</p>

          <div className="footer-socials">
            <a href="https://facebook.com" aria-label="Facebook">FB</a>
            <a href="https://instagram.com" aria-label="Instagram">IG</a>
            <a href="https://twitter.com" aria-label="Twitter">X</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
