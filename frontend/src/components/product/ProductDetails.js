// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { useAlert } from 'react-alert';

// import { getProductDetails, newReview, clearErrors } from '../../actions/productActions';
// import { addItemToCart } from '../../actions/cartActions';
// import { NEW_REVIEW_RESET } from '../../constants/productConstants';

// import MetaData from '../layouts/MetaData';
// import Loader from '../layouts/Loader';
// import ListReviews from '../review/ListReviews';
// import './ProductDetails.css';

// const ProductDetails = () => {
//     const [quantity, setQuantity] = useState(1);
//     const [rating, setRating] = useState(0);
//     const [comment, setComment] = useState('');

//     const dispatch = useDispatch();
//     const alert = useAlert();
//     const { id } = useParams();

//     const { loading, error, product } = useSelector(state => state.productDetails);
//     const { user } = useSelector(state => state.auth);
//     const { error: reviewError, success } = useSelector(state => state.newReview);

//     useEffect(() => {
//         dispatch(getProductDetails(id));

//         if (error) {
//             alert.error(error);
//             dispatch(clearErrors());
//         }

//         if (reviewError) {
//             alert.error(reviewError);
//             dispatch(clearErrors());
//         }

//         if (success) {
//             alert.success('Review posted successfully');
//             dispatch({ type: NEW_REVIEW_RESET });
//         }

//     }, [dispatch, alert, error, reviewError, success, id]);

//     const addToCart = () => {
//         dispatch(addItemToCart(id, quantity));
//         alert.success('Item Added to Cart');
//     };

//     const increaseQty = () => {
//         const count = document.querySelector('.count');
//         if (count.valueAsNumber >= product.stock) return;
//         const qty = count.valueAsNumber + 1;
//         setQuantity(qty);
//     };

//     const decreaseQty = () => {
//         const count = document.querySelector('.count');
//         if (count.valueAsNumber <= 1) return;
//         const qty = count.valueAsNumber - 1;
//         setQuantity(qty);
//     };

//     function setUserRatings() {
//         const stars = document.querySelectorAll('.star');
//         stars.forEach((star, index) => {
//             star.starValue = index + 1;
//             ['click', 'mouseover', 'mouseout'].forEach(function (e) {
//                 star.addEventListener(e, showRatings);
//             });
//         });

//         function showRatings(e) {
//             stars.forEach((star, index) => {
//                 if (e.type === 'click') {
//                     if (index < this.starValue) {
//                         star.classList.add('orange');
//                         setRating(this.starValue);
//                     } else {
//                         star.classList.remove('orange');
//                     }
//                 }

//                 if (e.type === 'mouseover') {
//                     if (index < this.starValue) {
//                         star.classList.add('yellow');
//                     } else {
//                         star.classList.remove('yellow');
//                     }
//                 }

//                 if (e.type === 'mouseout') {
//                     star.classList.remove('yellow');
//                 }
//             });
//         }
//     }

//     const reviewHandler = () => {
//         const formData = new FormData();
//         formData.set('rating', rating);
//         formData.set('comment', comment);
//         formData.set('productId', id);

//         dispatch(newReview(formData));
//     };

//     return (
//         <>
//             {loading ? <Loader /> : (
//                 <>
//                     <MetaData title={product.name} />
//                     <div className="product-details-container">
//                         <div className="product-details-wrapper">
//                             <div className="product-images">
//                                 <div className="main-image">
//                                     <img src={product.images && product.images[0].url} alt={product.name} />
//                                 </div>
//                                 <div className="image-thumbnails">
//                                     {product.images && product.images.map(img => (
//                                         <div key={img.public_id} className="thumbnail">
//                                             <img src={img.url} alt={product.name} />
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>

//                             <div className="product-details-info">
//                                 <h1 className="product-title">{product.name}</h1>
//                                 <p className="product-id">Product # {product._id}</p>

//                                 <hr />

//                                 <div className="product-rating-container">
//                                     <div className="rating-display">
//                                         <div className="stars-outer">
//                                             <div className="stars-inner" style={{ width: `${(product.ratings / 5) * 100}%` }}></div>
//                                         </div>
//                                         <span className="num-reviews">({product.numberofreviews} Reviews)</span>
//                                     </div>
//                                 </div>

//                                 <hr />

//                                 <p className="product-price-large">${product.price}</p>

//                                 <div className="quantity-selector">
//                                     <button className="qty-btn" onClick={decreaseQty}>-</button>
//                                     <input type="number" className="count" value={quantity} readOnly />
//                                     <button className="qty-btn" onClick={increaseQty}>+</button>
//                                 </div>

//                                 <button
//                                     type="button"
//                                     className="add-to-cart-btn"
//                                     disabled={product.stock === 0}
//                                     onClick={addToCart}
//                                 >
//                                     Add to Cart
//                                 </button>

//                                 <hr />

//                                 <p className="stock-status">
//                                     Status: <span className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
//                                         {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
//                                     </span>
//                                 </p>

//                                 <hr />

//                                 <h4 className="description-title">Description:</h4>
//                                 <p className="product-description">{product.description}</p>

//                                 <hr />

//                                 <p className="product-meta"><strong>Sold by:</strong> {product.seller}</p>

//                                 {user ? (
//                                     <button
//                                         className="submit-review-btn"
//                                         data-toggle="modal"
//                                         data-target="#ratingModal"
//                                         onClick={setUserRatings}
//                                     >
//                                         Submit Your Review
//                                     </button>
//                                 ) : (
//                                     <div className="alert alert-danger">
//                                         Login to post your review.
//                                     </div>
//                                 )}

//                                 <div className="modal fade" id="ratingModal" tabIndex="-1" role="dialog" aria-labelledby="ratingModalLabel" aria-hidden="true">
//                                     <div className="modal-dialog" role="document">
//                                         <div className="modal-content">
//                                             <div className="modal-header">
//                                                 <h5 className="modal-title" id="ratingModalLabel">Submit Review</h5>
//                                                 <button type="button" className="close" data-dismiss="modal" aria-label="Close">
//                                                     <span aria-hidden="true">&times;</span>
//                                                 </button>
//                                             </div>
//                                             <div className="modal-body">
//                                                 <ul className="stars">
//                                                     <li className="star"><i className="fa fa-star"></i></li>
//                                                     <li className="star"><i className="fa fa-star"></i></li>
//                                                     <li className="star"><i className="fa fa-star"></i></li>
//                                                     <li className="star"><i className="fa fa-star"></i></li>
//                                                     <li className="star"><i className="fa fa-star"></i></li>
//                                                 </ul>

//                                                 <textarea
//                                                     name="review"
//                                                     className="review-textarea"
//                                                     value={comment}
//                                                     onChange={(e) => setComment(e.target.value)}
//                                                     placeholder="Write your review here..."
//                                                 ></textarea>

//                                                 <button
//                                                     className="submit-btn"
//                                                     data-dismiss="modal"
//                                                     aria-label="Close"
//                                                     onClick={reviewHandler}
//                                                 >
//                                                     Submit
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {product.reviews && product.reviews.length > 0 && (
//                             <ListReviews reviews={product.reviews} />
//                         )}
//                     </div>
//                 </>
//             )}
//         </>
//     );
// };

// export default ProductDetails;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  getProductDetails,
  newReview,
  clearErrors,
} from "../../actions/productActions";
import { addItemToCart } from "../../actions/cartActions";
import { NEW_REVIEW_RESET } from "../../constants/productConstants";

import MetaData from "../layouts/MetaData";
import Loader from "../layouts/Loader";
import ListReviews from "../review/ListReviews";
import "./ProductDetails.css";

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const dispatch = useDispatch();
  const { id } = useParams();

  const { loading, error, product } = useSelector(
    (state) => state.productDetails
  );
  const { user } = useSelector((state) => state.auth);
  const { error: reviewError, success } = useSelector(
    (state) => state.newReview
  );

  useEffect(() => {
    dispatch(getProductDetails(id));

    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }

    if (reviewError) {
      toast.error(reviewError);
      dispatch(clearErrors());
    }

    if (success) {
      toast.success("Review posted successfully");
      dispatch({ type: NEW_REVIEW_RESET });
    }
  }, [dispatch, error, reviewError, success, id]);

  const addToCartHandler = () => {
    dispatch(addItemToCart(id, quantity));
    toast.success("Item added to cart");
  };

  const increaseQty = () => {
    if (quantity >= product.stock) return;
    setQuantity(quantity + 1);
  };

  const decreaseQty = () => {
    if (quantity <= 1) return;
    setQuantity(quantity - 1);
  };

  const submitReviewHandler = () => {
    const formData = new FormData();
    formData.set("rating", rating);
    formData.set("comment", comment);
    formData.set("productid", id); 

    dispatch(newReview(formData));
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <MetaData title={product.name} />

          <div className="product-details-container">
            <div className="product-details-wrapper">
              <div className="product-images">
                <img src={product.images && product.images[0] ? product.images[0].url : ''} alt={product.name} />
              </div>

              <div className="product-details-info">
                <h2>{product.name}</h2>
                <p>Product # {product._id}</p>

                <p className="price">${product.price}</p>

                <div className="stock">
                  Status:
                  <span className={product.stock > 0 ? "green" : "red"}>
                    {product.stock > 0 ? " In Stock" : " Out of Stock"}
                  </span>
                </div>

                <div className="quantity">
                  <button onClick={decreaseQty}>-</button>
                  <input type="number" value={quantity} readOnly />
                  <button onClick={increaseQty}>+</button>
                </div>

                <button
                  disabled={product.stock === 0}
                  onClick={addToCartHandler}
                >
                  Add to Cart
                </button>

                <hr />

                <p>{product.description}</p>

                {user ? (
                  <>
                    <hr />
                    <h4>Submit Review</h4>
                    <select onChange={(e) => setRating(e.target.value)}>
                      <option value="0">Select Rating</option>
                      <option value="1">1 - Poor</option>
                      <option value="2">2 - Fair</option>
                      <option value="3">3 - Good</option>
                      <option value="4">4 - Very Good</option>
                      <option value="5">5 - Excellent</option>
                    </select>

                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />

                    <button onClick={submitReviewHandler}>Submit</button>
                  </>
                ) : (
                  <p>Please login to submit review</p>
                )}
              </div>
            </div>

            {product.reviews && product.reviews.length > 0 && (
              <ListReviews reviews={product.reviews} />
            )}
          </div>
        </>
      )}
    </>
  );
};

export default ProductDetails;
