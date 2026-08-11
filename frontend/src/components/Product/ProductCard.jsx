import "./ProductCard.css";

function ProductCard({ product }) {

  if (!product) {
    return null;
  }

  return (
    <div className="product-card">

      {/* Image */}

      <div className="product-image-container">

        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="product-image"
          />
        ) : (
          <div className="product-placeholder">
            🛍️
          </div>
        )}

        <button
          className="wishlist-button"
          onClick={() => alert("Added to wishlist")}
        >
          ♡
        </button>

      </div>

      {/* Details */}

      <div className="product-details">

        <span className="product-category">
          {product.category || "General"}
        </span>

        <h3 className="product-name">
          {product.name}
        </h3>

        <div className="product-rating">
          <span>★</span>
          <span>4.5</span>
          <span className="rating-count">
            (120)
          </span>
        </div>

        <div className="product-bottom">

          <strong className="product-price">
            ₹{Number(product.price || 0).toLocaleString("en-IN")}
          </strong>

          <button
            className="add-cart-button"
            onClick={() => alert(`${product.name} added to cart`)}
          >
            Add +
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;