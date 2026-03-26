import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync } from '../redux/slices/productSlice';
import '../styles/home.css';

function Home() {
  const dispatch = useDispatch();
  const { products, isLoading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductsAsync({ limit: 10, page: 1 }));
  }, [dispatch]);

  return (
    <div className="home">
      <div className="home-banner">
        <div className="banner-content">
          <h1>Welcome to Amazon Clone</h1>
          <p>Shop millions of products at great prices</p>
        </div>
      </div>
      <div className="home-container">
        <h2>Featured Products</h2>
        {isLoading && <p className="loading">Loading products...</p>}
        {error && <p className="error">Error: {error}</p>}
        {!isLoading && products.length === 0 && (
          <p className="no-products">No products found</p>
        )}
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                <img src={product.image || '/placeholder.png'} alt={product.title} />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <p className="product-price">${product.price}</p>
                <p className="product-rating">⭐ {product.rating || 0} (0 reviews)</p>
                <button className="add-to-cart-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;