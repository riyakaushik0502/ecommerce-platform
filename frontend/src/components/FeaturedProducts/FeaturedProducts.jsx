import React, { useEffect, useState } from "react";
import { getFeaturedProducts } from "../../services/productService";
import ProductCard from "../Product/ProductCard";
import "./FeaturedProducts.css";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFeaturedProducts(0, 8);

      // Spring Page response contains content
      setProducts(data?.content || []);
    } catch (err) {
      console.error("Failed to load featured products:", err);
      setError("Unable to load featured products.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="featured-products">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>Loading products...</p>
        </div>

        <div className="products-grid">
          {[1, 2, 3, 4].map((item) => (
            <div className="product-loading" key={item}>
              Loading...
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="featured-products">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <p className="product-error">{error}</p>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="featured-products">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>No products available.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="featured-products">
      <div className="section-heading">
        <h2>Featured Products</h2>
        <p>Explore our most popular products</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;