import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ProductCard from './ProductCard';
import '../styles/product-grid.css';

function ProductGrid({
  products,
  isLoading,
  error,
  pagination,
  onAddToCart,
  onViewDetails,
  onPageChange,
}) {
  if (isLoading) {
    return (
      <div className="product-grid-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-grid-container">
        <div className="error-message">
          <p>❌ {error}</p>
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="product-grid-container">
        <div className="no-products">
          <p>🔍 No products found</p>
          <p className="no-products-hint">Try adjusting your filters</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn prev"
            onClick={() => onPageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
          >
            <FaChevronLeft /> Previous
          </button>

          <div className="pagination-info">
            Page {pagination.currentPage} of {pagination.totalPages}
            <span className="total-products">
              ({pagination.totalProducts} products)
            </span>
          </div>

          <button
            className="pagination-btn next"
            onClick={() => onPageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
          >
            Next <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductGrid;
