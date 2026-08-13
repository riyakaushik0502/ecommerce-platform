import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const checkLogin = () => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Invalid user data");
        setUser(null);
      }
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    checkLogin();

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setMenuOpen(false);

    navigate("/");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* ================= LOGO ================= */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <span className="logo-icon">S</span>

          <span className="logo-text">
            Shop<span>Ease</span>
          </span>
        </Link>


        {/* ================= DESKTOP NAV ================= */}

        <nav className="navbar-links">

          <Link to="/" className="navbar-link">
            Home
          </Link>

          <Link to="/products" className="navbar-link">
            Products
          </Link>

          <a
            href="/#categories"
            className="navbar-link"
          >
            Categories
          </a>

          <a
            href="/#offers"
            className="navbar-link"
          >
            Offers
          </a>

        </nav>


        {/* ================= RIGHT SIDE ================= */}

        <div className="navbar-actions">

          {/* Search */}

          <button
            className="navbar-icon-button"
            onClick={() => navigate("/products")}
            title="Search"
          >
            <span>⌕</span>
          </button>


          {/* Wishlist */}

          <button
            className="navbar-icon-button"
            onClick={() => alert("Wishlist coming soon")}
            title="Wishlist"
          >
            <span>♡</span>
          </button>


          {/* Cart */}

          <button
            className="navbar-icon-button cart-button"
            onClick={() => alert("Cart coming soon")}
            title="Cart"
          >
            <span>🛒</span>

            <span className="cart-badge">
              0
            </span>
          </button>


          {/* Divider */}

          <span className="navbar-divider"></span>


          {/* ================= USER ================= */}

          {user ? (

            <div className="navbar-user">

              <div className="user-avatar">
                {user.firstName
                  ? user.firstName
                      .charAt(0)
                      .toUpperCase()
                  : "U"}
              </div>

              <div className="user-info">

                <span className="user-greeting">
                  Hello,
                </span>

                <span className="user-name">
                  {user.firstName || "User"}
                </span>

              </div>

              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          ) : (

            <div className="auth-buttons">

              <Link
                to="/login"
                className="login-nav-button"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="register-nav-button"
              >
                Sign Up
              </Link>

            </div>

          )}

        </div>


        {/* ================= MOBILE BUTTON ================= */}

        <button
          className="mobile-menu-button"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          aria-label="Toggle menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </div>


      {/* ================= MOBILE MENU ================= */}

      {menuOpen && (

        <div className="mobile-menu">

          <Link
            to="/"
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={closeMenu}
          >
            Products
          </Link>

          <a
            href="/#categories"
            onClick={closeMenu}
          >
            Categories
          </a>

          <a
            href="/#offers"
            onClick={closeMenu}
          >
            Offers
          </a>


          <div className="mobile-menu-divider"></div>


          {user ? (

            <>
              <div className="mobile-user">

                <div className="user-avatar">
                  {user.firstName
                    ? user.firstName
                        .charAt(0)
                        .toUpperCase()
                    : "U"}
                </div>

                <div>
                  <span>Hello,</span>
                  <strong>
                    {user.firstName || "User"}
                  </strong>
                </div>

              </div>

              <button
                className="mobile-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>

          ) : (

            <div className="mobile-auth">

              <Link
                to="/login"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
              >
                Create Account
              </Link>

            </div>

          )}

        </div>

      )}

    </header>
  );
}

export default Navbar;