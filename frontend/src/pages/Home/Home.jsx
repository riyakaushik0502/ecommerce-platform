
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/Product/ProductCard";
import { getFeaturedProducts } from "../../services/productService";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Products from API:", data);

        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Product API Error:", err);

        setError(
          "Unable to load products. Please make sure Product Service is running."
        );

        setLoading(false);
      });
  }, []);

  return (
    <div className="home">
      <Navbar />

      <main>
        {/* ================= HERO ================= */}
        <Hero />

        {/* ================= CATEGORIES ================= */}
        <section className="categories-section" id="categories">
          <div className="section-container">
            <div className="section-header">
              <div>
                <span className="section-label">Explore</span>

                <h2>Shop by Category</h2>
              </div>
            </div>

            <div className="categories-grid">
              <div className="category-card">
                <div className="category-icon">📱</div>
                <h3>Electronics</h3>
                <span>Latest gadgets</span>
              </div>

              <div className="category-card">
                <div className="category-icon">👕</div>
                <h3>Fashion</h3>
                <span>Trending styles</span>
              </div>

              <div className="category-card">
                <div className="category-icon">🏠</div>
                <h3>Home</h3>
                <span>Make it beautiful</span>
              </div>

              <div className="category-card">
                <div className="category-icon">🎮</div>
                <h3>Gaming</h3>
                <span>Play better</span>
              </div>

              <div className="category-card">
                <div className="category-icon">💄</div>
                <h3>Beauty</h3>
                <span>Look your best</span>
              </div>

              <div className="category-card">
                <div className="category-icon">⚽</div>
                <h3>Sports</h3>
                <span>Stay active</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
        <section className="products-section" id="products">
          <div className="section-container">
            <div className="section-header">
              <div>
                <span className="section-label">Our Collection</span>

                <h2>Featured Products</h2>

                <p>
                  Discover some of our most popular products.
                </p>
              </div>

             
             <Link to="/products" className="view-all-button">
                  View All →
             </Link>
            </div>

            {/* Loading */}
            {loading && (
              <div className="loading-container">
                <div className="loader"></div>

                <p>Loading products...</p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="error-container">
                <span>⚠️</span>

                <p>{error}</p>
              </div>
            )}

            {/* Empty */}
            {!loading &&
              !error &&
              products.length === 0 && (
                <div className="empty-container">
                  <span>🛍️</span>

                  <h3>No products found</h3>

                  <p>
                    Add some products to your database.
                  </p>
                </div>
              )}

            {/* Products */}
            {!loading &&
              !error &&
              products.length > 0 && (
                <div className="products-grid">
                  {products.slice(0, 8).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              )}
          </div>
        </section>

        {/* ================= OFFER ================= */}
        <section className="offer-section" id="offers">
          <div className="offer-container">
            <div>
              <span>LIMITED TIME OFFER</span>

              <h2>Get up to 40% OFF</h2>

              <p>
                Grab your favorite products before
                the offer ends.
              </p>

              <button>Shop Deals →</button>
            </div>

            <div className="offer-icon">🏷️</div>
          </div>
        </section>
      </main>
        <Footer />
    </div>
  );
}

export default Home;

