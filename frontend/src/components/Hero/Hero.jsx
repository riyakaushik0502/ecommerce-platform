import "./Hero.css";
import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="offer">
          🔥 Biggest Sale of the Year
        </span>

        <h1>
          Discover Amazing
          <span> Products</span>
        </h1>

        <p>
          Shop the latest electronics, fashion,
          laptops, mobiles and much more with
          exciting discounts.
        </p>

        <div className="hero-buttons">

          <button className="shop-btn">
            Shop Now
          </button>

          <button className="explore-btn">
            Explore
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src={heroImage}
          alt="Hero"
        />

      </div>

    </section>
  );
}

export default Hero;