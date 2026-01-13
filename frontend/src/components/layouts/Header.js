import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { logout } from '../../actions/userActions';
import Search from './Search';
import './Header.css';

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, loading } = useSelector(state => state.auth);
    const { cartItems } = useSelector(state => state.cart);

    const logoutHandler = () => {
        dispatch(logout());
        toast.success('Logged out successfully.');
        navigate('/');
    };

    return (
        <>
            <nav className="navbar">
                <div className="navbar-container">
                    <div className="navbar-left">
                        <Link to="/" className="navbar-brand">
                            <span className="brand-logo">🛒 ShopKart</span>
                        </Link>
                        
                        <div className="navbar-location">
                            <i className="fa fa-map-marker"></i>
                            <div>
                                <span className="location-label">Deliver to</span>
                                <span className="location-value">India</span>
                            </div>
                        </div>
                    </div>

                    <div className="navbar-search">
                        <Search />
                    </div>

                    <div className="navbar-right">
                        {user ? (
                            <div className="dropdown">
                                <button className="dropbtn">
                                    <i className="fa fa-user"></i> {user && user.name}
                                </button>
                                <div className="dropdown-content">
                                    <Link to="/me">Profile</Link>
                                    <Link to="/orders/me">Orders</Link>
                                    {user && user.role === 'admin' && (
                                        <>
                                            <Link to="/admin/products">Update Product</Link>
                                            <Link to="/admin/product">Add Product</Link>
                                            <Link to="/admin/orders">All Orders</Link>
                                            <Link to="/admin/users">Users</Link>
                                        </>
                                    )}
                                    <Link to="/" onClick={logoutHandler}>Logout</Link>
                                </div>
                            </div>
                        ) : (
                            !loading && (
                                <Link to="/login" className="navbar-link">
                                    <i className="fa fa-user"></i> Sign In
                                </Link>
                            )
                        )}

                        <Link to="/cart" className="navbar-cart">
                            <i className="fa fa-shopping-cart"></i>
                            <span className="cart-count">{cartItems.length}</span>
                            <span>Cart</span>
                        </Link>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Header;
