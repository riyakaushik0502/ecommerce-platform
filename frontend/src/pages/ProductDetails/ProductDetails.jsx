import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import { getProductById } from "../../services/productService";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProductById(id);

      console.log("Product Details:", data);

      setProduct(data);
    } catch (err) {
      console.error(err);

      setError("Unable to load product details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <Navbar />

        <div className="details-loading">
          <div className="loader"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <Navbar />

        <div className="details-error">
          <span>⚠️</span>

          <h2>Product not found</h2>

          <p>{error}</p>

          <button onClick={() => navigate("/products")}>
            ← Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">

      <Navbar />

      <main className="product-details-container">

        {/* Breadcrumb */}

        <div className="breadcrumb">
          <span onClick={() => navigate("/")}>
            Home
          </span>

          <span> / </span>

          <span onClick={() => navigate("/products")}>
            Products
          </span>

          <span> / </span>

          <strong>{product.name}</strong>
        </div>

        {/* Product */}

        <section className="product-details">

          {/* Image */}

          <div className="product-details-image">

            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
              />
            ) : (
              <div className="no-image">
                🛍️
              </div>
            )}

          </div>

          {/* Information */}

          <div className="product-details-info">

            <span className="product-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="product-rating">
              ⭐⭐⭐⭐⭐
              <span> 4.8 (120 reviews)</span>
            </div>

            <div className="product-price">
              ₹{product.price}
            </div>

            <p className="product-description">
              {product.description ||
                "Discover this amazing product with great quality and value."}
            </p>

            <div className="product-stock">

              {product.stock > 0 ? (
                <span className="in-stock">
                  ✓ In Stock
                </span>
              ) : (
                <span className="out-stock">
                  ✕ Out of Stock
                </span>
              )}

              <span>
                {product.stock} available
              </span>

            </div>

            {/* Quantity */}

            <div className="quantity-section">

              <span>Quantity</span>

              <div className="quantity-control">

                <button>-</button>

                <span>1</span>

                <button>+</button>

              </div>

            </div>

            {/* Buttons */}

            <div className="product-actions">

              <button
                className="add-cart-btn"
                disabled={product.stock <= 0}
              >
                🛒 Add to Cart
              </button>

              <button className="buy-now-btn">
                Buy Now
              </button>

            </div>

            {/* Features */}

            <div className="product-features">

              <div>
                🚚
                <div>
                  <strong>Free Delivery</strong>
                  <span>On orders above ₹499</span>
                </div>
              </div>

              <div>
                🔄
                <div>
                  <strong>Easy Returns</strong>
                  <span>7 days return policy</span>
                </div>
              </div>

              <div>
                🔒
                <div>
                  <strong>Secure Payment</strong>
                  <span>100% secure checkout</span>
                </div>
              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ProductDetails;