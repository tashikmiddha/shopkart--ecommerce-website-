import React from 'react';
import { Link } from 'react-router-dom';
import './Product.css';

const Product = ({ product }) => {
    return (
        <div className="product-card">
            <Link to={`/product/${product._id}`}>
                <img
                    className="product-image"
                    src={product.images && product.images[0] ? product.images[0].url : ''}
                    alt={product.name}
                />
            </Link>
            
            <div className="product-info">
                <Link to={`/product/${product._id}`} className="product-name">
                    {product.name}
                </Link>
                
                <div className="product-rating">
                    <div className="rating-stars">
                        <div className="stars-outer">
                            <div 
                                className="stars-inner" 
                                style={{ width: `${(product.ratings / 5) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                    <span className="review-count">({product.numberofreviews})</span>
                </div>

                <p className="product-price">${product.price}</p>
                
                <Link to={`/product/${product._id}`} className="view-details-btn">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default Product;
