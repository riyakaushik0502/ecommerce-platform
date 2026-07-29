import "./Navbar.css";
import { Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaSearch
} from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        <Link to="/">🛍 ShopEasy</Link>
      </div>

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search for mobiles, laptops, watches..."
        />
      </div>

      <nav className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/">Categories</Link>

      </nav>

      <div className="nav-icons">

        <Link to="/">
          <FaHeart />
        </Link>

        <Link to="/cart" className="cart">

          <FaShoppingCart />

          <span className="badge">
            0
          </span>

        </Link>

        <Link to="/login">
          <FaUser />
        </Link>

      </div>

    </header>
  );
}

export default Navbar;