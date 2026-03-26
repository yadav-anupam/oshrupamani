import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchProductsAsync, fetchCategoriesAsync } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import ProductFilters from '../components/ProductFilters';
import ProductGrid from '../components/ProductGrid';
import '../styles/products.css';

function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, categories, pagination, isLoading, error } = useSelector(
    (state) => state.products
  );

  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    page: 1,
  });

  // Fetch categories on mount
  useEffect(() => {
    dispatch(fetchCategoriesAsync());
  }, [dispatch]);

  // Fetch products when filters change
  useEffect(() => {
    dispatch(fetchProductsAsync(filters));
  }, [filters, dispatch]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        id: product._id,
        title: product.title,
        price: product.discountPrice || product.price,
        image: product.image,
        quantity: 1,
      })
    );
    toast.success(`${product.title} added to cart!`);
  };

  const handleViewDetails = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <div className="products-page">
      <div className="products-container">
        {/* Page Header */}
        <div className="products-header">
          <h1>Browse Our Products</h1>
          <p>Find the best deals on thousands of items</p>
        </div>

        {/* Filters and Products */}
        <div className="products-content">
          {/* Sidebar Filters */}
          <div className="filters-sidebar">
            <ProductFilters
              onFilterChange={handleFilterChange}
              categories={categories}
            />
          </div>

          {/* Main Product Area */}
          <div className="products-main">
            {/* Results Info */}
            {!isLoading && products.length > 0 && (
              <div className="results-info">
                <span>
                  Showing{' '}
                  <strong>
                    {(pagination?.currentPage - 1) * 12 + 1} -
                    {Math.min(pagination?.currentPage * 12, pagination?.totalProducts)}
                  </strong>{' '}
                  of <strong>{pagination?.totalProducts}</strong> products
                </span>
              </div>
            )}

            {/* Product Grid */}
            <ProductGrid
              products={products}
              isLoading={isLoading}
              error={error}
              pagination={pagination}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
