import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleClick}>

      {/* Product Image */}
      <div className="product-image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          onError={(event) => {
            event.currentTarget.src =
              "https://dummyjson.com/image/400x400?text=Product";
          }}
        />

        {/* Category */}
        {product.category && (
          <span className="product-category">
            {product.category}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="product-info">

        <h3 className="product-name">
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">

          <div className="product-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </div>

          <button
            className="add-cart-button"
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;