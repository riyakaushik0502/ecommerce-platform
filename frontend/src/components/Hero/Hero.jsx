import { useNavigate } from "react-router-dom";

import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-container">

        {/* Left Content */}

        <div className="hero-content">

          <span className="hero-tag">
            ✨ New Collection 2026
          </span>

          <h1>
            Discover Products
            <br />
            <span>You'll Love.</span>
          </h1>

          <p>
            Shop the latest products at amazing prices.
            Discover quality, style and convenience —
            all in one place.
          </p>

          <div className="hero-buttons">

            <button
              className="hero-primary-button"
              onClick={() => {
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Shop Now →
            </button>

            <button
              className="hero-secondary-button"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>

          </div>

          <div className="hero-stats">

            <div>
              <strong>10K+</strong>
              <span>Products</span>
            </div>

            <div>
              <strong>5K+</strong>
              <span>Customers</span>
            </div>

            <div>
              <strong>4.8</strong>
              <span>Rating</span>
            </div>

          </div>

        </div>

        {/* Right Visual */}

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <div className="hero-card hero-card-one">
            🛍️
          </div>

          <div className="hero-card hero-card-two">
            👟
          </div>

          <div className="hero-card hero-card-three">
            🎧
          </div>

          <div className="hero-main-card">
            <div className="hero-product-icon">
              🛒
            </div>

            <span>Premium Shopping</span>

            <strong>Everything you need</strong>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;