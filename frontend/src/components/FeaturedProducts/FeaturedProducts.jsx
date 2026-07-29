import { useEffect, useState } from "react";
import ProductCard from "../Product/ProductCard";
import { getFeaturedProducts } from "../../services/productService";
import "./FeaturedProducts.css";

function FeaturedProducts() {

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        loadProducts();
    }, [page]);

    const loadProducts = async () => {
        try {
            const response = await getFeaturedProducts(page, 8);

            setProducts(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="featured">

            <h2>Featured Products</h2>

            <div className="product-grid">

                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

            <div className="pagination">

                <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                >
                    ← Previous
                </button>

                <span className="page-info">
                    Page {page + 1} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages - 1}
                    onClick={() => setPage(page + 1)}
                >
                    Next →
                </button>

            </div>

        </section>
    );
}

export default FeaturedProducts;