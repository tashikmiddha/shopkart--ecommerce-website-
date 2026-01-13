import React, { Fragment, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import MetaData from '../layouts/MetaData';
import CheckoutSteps from './CheckoutSteps';
import { createOrder, clearErrors } from '../../actions/orderActions';

const Payment = () => {
    const [paymentMethod, setPaymentMethod] = useState('COD');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems, shippingInfo } = useSelector(state => state.cart);
    const { error, order } = useSelector(state => state.newOrder);

    const orderInfo = JSON.parse(sessionStorage.getItem('orderInfo'));

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }

        if (order) {
            navigate('/success');
        }
    }, [dispatch, error, order, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();

        if (!orderInfo) {
            toast.error('Order information missing');
            console.log(error)
            return;
        }

        const orderData = {
            orderItems: cartItems,
            shippingInfo: shippingInfo,
            itemsPrice: orderInfo.itemsPrice,
            shippingPrice: orderInfo.shippingPrice,
            taxPrice: orderInfo.taxPrice,
            totalPrice: orderInfo.totalPrice,
            paymentInfo: {
                id: paymentMethod === 'COD' ? 'COD_PAYMENT' : 'CARD_PAYMENT',
                status: paymentMethod === 'COD' ? 'pending' : 'succeeded'
            },
            paymentMethod
        };

        dispatch(createOrder(orderData));
    };

    return (
        <Fragment>
            <MetaData title={'Payment'} />
            <CheckoutSteps shipping confirmOrder payment />

            <div className="row wrapper">
                <div className="col-10 col-lg-5 row wrapper" style={{ position: 'relative', zIndex: 10 }}>
                    <form className="shadow-lg" onSubmit={submitHandler}>
                        <h1 className="mb-4">Payment Method</h1>

                        <div className="form-group">
                            <label>Select Payment Method</label>
                            <select
                                className="form-control "
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            >
                                <option value="COD">Cash on Delivery</option>
                                <option value="Card">Credit / Debit Card</option>
                            </select>
                        </div>

                        <button
                            id="pay_btn"
                            type="submit"
                            className="btn btn-block py-3"
                        >
                            Pay – ₹{orderInfo?.totalPrice}
                        </button>
                    </form>
                </div>
            </div>
        </Fragment>
    );
};

export default Payment;
