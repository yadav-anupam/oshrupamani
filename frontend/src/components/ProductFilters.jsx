import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';
import '../styles/product-filters.css';

function ProductFilters({ onFilterChange, categories = [] }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [openFilters, setOpenFilters] = useState(true);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(selectedRating === rating ? '' : rating);
  };

  const handlePriceChange = (type, value) => {
    if (type === 'min') {
      setMinPrice(value);
    } else {
      setMaxPrice(value);
    }
  };

  const handleApplyFilters = () => {
    onFilterChange({
      search,
      category: selectedCategory,
      minPrice,
      maxPrice,
      rating: selectedRating,
      page: 1,
    });
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSelectedRating('');
    onFilterChange({
      search: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      page: 1,
    });
  };

  return (
    <div className="product-filters">
      <div className="filters-header">
        <h3>
          <FaFilter /> Filters
        </h3>
        <button
          className="toggle-filters"
          onClick={() => setOpenFilters(!openFilters)}
        >
          {openFilters ? <FaTimes /> : <FaFilter />}
        </button>
      </div>

      {openFilters && (
        <div className="filters-content">
          {/* Search */}
          <div className="filter-group">
            <label>Search Products</label>
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          {/* Category */}
          <div className="filter-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <label>Price Range</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => handlePriceChange('min', e.target.value)}
                className="price-input"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => handlePriceChange('max', e.target.value)}
                className="price-input"
              />
            </div>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <label>Rating</label>
            <div className="rating-filters">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  className={`rating-btn ${
                    selectedRating === String(rating) ? 'active' : ''
                  }`}
                  onClick={() => handleRatingChange(String(rating))}
                >
                  {rating}⭐ & up
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="filter-actions">
            <button className="btn-apply-filters" onClick={handleApplyFilters}>
              Apply Filters
            </button>
            <button className="btn-clear-filters" onClick={handleClearFilters}>
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductFilters;
