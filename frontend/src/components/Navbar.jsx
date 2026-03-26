import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import '../styles/navbar.css';

function Navbar() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { itemCount } = useSelector((state) => state.cart);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="navbar-title">AmazonClone</span>
        </Link>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>

        <div className="navbar-menu">
          <Link to="/products" className="nav-link">
            Shop
          </Link>

          {isAuthenticated ? (
            <>
              <span className="user-greeting">Hi, {user?.name}</span>
              <Link to="/orders" className="nav-link">
                Orders
              </Link>
              <button
                onClick={handleLogout}
                className="nav-link logout-btn"
                title="Logout"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <FaUser /> Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </>
          )}

          <Link to="/cart" className="nav-link cart-link">
            <FaShoppingCart /> Cart ({itemCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
