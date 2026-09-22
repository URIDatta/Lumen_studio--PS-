import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <Link to="/" className="brand">
              <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="15" stroke="#9a7b4f" strokeWidth="1.4" />
                <circle cx="16" cy="16" r="8.5" fill="#1c1c1a" />
                <circle cx="13" cy="13" r="2.4" fill="#fff" opacity=".85" />
              </svg>
              Lumen Studio
            </Link>
            <p className="foot-blurb">A fine-photography studio crafting light into lasting images since 2011.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/services">Services & Pricing</Link></li>
              <li><Link to="/about">About the Studio</Link></li>
              <li><Link to="/booking">Book a Session</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Portraits</Link></li>
              <li><Link to="/services">Weddings</Link></li>
              <li><Link to="/services">Commercial</Link></li>
              <li><Link to="/services">Product</Link></li>
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><Link to="/contact">Visit Us</Link></li>
              <li><a href="mailto:hello@lumenstudio.co">hello@lumenstudio.co</a></li>
              <li><a href="tel:+919876543210">+91 98765 43210</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Lumen Studio. All rights reserved.</span>
          <span>Mon–Sat · 9:00–19:00 · Bengaluru</span>
        </div>
      </div>
    </footer>
  );
}