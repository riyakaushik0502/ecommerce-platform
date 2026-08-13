import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import ProductCard from "../../components/Product/ProductCard";

import {
  getAllProducts,
  searchProducts as searchProductsAPI,
} from "../../services/productService";

import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  // ===============================
  // Load All Products
  // ===============================
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllProducts();

      console.log("Products:", data);

      setProducts(data);
    } catch (err) {
      console.error("Products API Error:", err);

      setError(
        "Unable to load products. Please make sure Product Service is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // Search Products
  // ===============================
  const handleSearch = async () => {
    const keyword = search.trim();

    // If search box is empty, load all products
    if (!keyword) {
      loadProducts();
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await searchProductsAPI(keyword);

      console.log("Search Results:", data);

      setProducts(data);
    } catch (err) {
      console.error("Search Error:", err);

      setError("Unable to search products.");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // Initial API Call
  // ===============================
  useEffect(() => {
    loadProducts();
  }, []);

  // ===============================
  // Enter Key
  // ===============================
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="products-page">

      <Navbar />

      <main>

        {/* ================= HEADER ================= */}

        <section className="products-header">

          <div className="products-header-content">

            <span>OUR COLLECTION</span>

            <h1>All Products</h1>

            <p>
              Discover our latest products and find
              something perfect for you.
            </p>

          </div>

        </section>


        {/* ================= PRODUCTS ================= */}

        <section className="products-list-section">

          <div className="products-list-container">

            {/* ================= TOP BAR ================= */}

            <div className="products-topbar">

              <div>

                <h2>Products</h2>

                {!loading && !error && (
                  <p>
                    {products.length} products available
                  </p>
                )}

              </div>


              {/* ================= SEARCH ================= */}

              <div className="product-search">

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                />

                <button onClick={handleSearch}>
                  🔍
                </button>

              </div>

            </div>


            {/* ================= LOADING ================= */}

            {loading && (

              <div className="products-loading">

                <div className="loader"></div>

                <p>
                  Loading products...
                </p>

              </div>

            )}


            {/* ================= ERROR ================= */}

            {error && (

              <div className="products-error">

                <span>⚠️</span>

                <h3>
                  Something went wrong
                </h3>

                <p>
                  {error}
                </p>

                <button onClick={loadProducts}>
                  Try Again
                </button>

              </div>

            )}


            {/* ================= EMPTY ================= */}

            {!loading &&
              !error &&
              products.length === 0 && (

                <div className="products-empty">

                  <span>🛍️</span>

                  <h3>
                    No products found
                  </h3>

                  <p>
                    Try searching for another product.
                  </p>

                </div>

              )}


            {/* ================= PRODUCT GRID ================= */}

            {!loading &&
              !error &&
              products.length > 0 && (

                <div className="all-products-grid">

                  {products.map((product) => (

                    <ProductCard
                      key={product.id}
                      product={product}
                    />

                  ))}

                </div>

              )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Products;