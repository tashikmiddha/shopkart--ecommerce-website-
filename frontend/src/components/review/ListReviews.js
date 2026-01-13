import React from 'react';
import './ListReviews.css';

const ListReviews = ({ reviews }) => {
    return (
        <div className="reviews-section">
            <h3 className="reviews-title">Customer Reviews</h3>
            <hr />
            {reviews && reviews.map(review => (
                <div key={review._id} className="review-card">
                    <div className="review-header">
                        <img src="/images/default_avatar.jpg" alt={review.name} className="reviewer-avatar" />
                        <div>
                            <p className="reviewer-name">{review.name}</p>
                            <div className="review-rating">
                                <div className="stars-outer-small">
                                    <div className="stars-inner-small" style={{ width: `${(review.rating / 5) * 100}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default ListReviews;
