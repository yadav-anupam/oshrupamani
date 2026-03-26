import React from 'react';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import '../styles/product-card.css';

function ProductCard({ product, onAddToCart, onViewDetails }) {
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div className="product-card">
      {discount > 0 && <div className="discount-badge">{discount}%</div>}

      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>

        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.floor(product.rating) ? 'filled' : 'empty'}
              />
            ))}
          </div>
          <span className="rating-text">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        <div className="product-price">
          {product.discountPrice ? (
            <>
              <span className="original-price">${product.price.toFixed(2)}</span>
              <span className="sale-price">${product.discountPrice.toFixed(2)}</span>
            </>
          ) : (
            <span className="sale-price">${product.price.toFixed(2)}</span>
          )}
        </div>

        <div className="product-stock">
          {product.stock > 0 ? (
            <span className="in-stock">In Stock</span>
          ) : (
            <span className="out-of-stock">Out of Stock</span>
          )}
        </div>

        <div className="product-actions">
          <button
            className="btn-add-cart"
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
          >
            <FaShoppingCart /> Add to Cart
          </button>
          <button className="btn-view-details" onClick={() => onViewDetails(product._id)}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
