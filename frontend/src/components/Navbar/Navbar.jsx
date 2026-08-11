import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) {
      return;
    }

    console.log("Searching for:", search);

    // Search functionality will be connected to backend later.
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          Shop<span>Ease</span>
        </Link>

        {/* Navigation */}
        <nav className="navbar-links">
          <Link to="/" className="nav-link active">
            Home
          </Link>

          <a href="#products" className="nav-link">
            Products
          </a>

          <a href="#categories" className="nav-link">
            Categories
          </a>

          <a href="#offers" className="nav-link">
            Offers
          </a>
        </nav>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>

        {/* Actions */}
        <div className="navbar-actions">

          <button
            className="icon-button"
            title="Wishlist"
            onClick={() => alert("Wishlist coming soon")}
          >
            ♡
          </button>

          <button
            className="icon-button cart-button"
            title="Cart"
            onClick={() => alert("Cart coming soon")}
          >
            🛒
            <span className="cart-count">0</span>
          </button>

          <button
            className="login-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;