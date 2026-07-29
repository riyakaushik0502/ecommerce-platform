import "./ProductCard.css";
import { FaHeart, FaStar, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="discount-badge">
        20% OFF
      </div>

      <div className="wishlist">
        <FaHeart />
      </div>

      <div className="image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
        />
      </div>

      <div className="product-info">

        <div className="rating">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />

          <span>(4.8)</span>
        </div>

        <h3>{product.name}</h3>

        <p className="description">
          {product.description}
        </p>

        <div className="price">

          <span className="new-price">
            ₹{product.price}
          </span>

          <span className="old-price">
            ₹{Math.round(product.price * 1.2)}
          </span>

        </div>

        <div className="delivery">

            🚚 Free Delivery

        </div>

        <button>

          <FaShoppingCart />

          Add To Cart

        </button>

      </div>

    </div>
  );
}

export default ProductCard;