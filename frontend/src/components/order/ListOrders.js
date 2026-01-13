import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import MetaData from '../layouts/MetaData';
import Loader from '../layouts/Loader';
import { myOrders, clearErrors } from '../../actions/orderActions';

const ListOrders = () => {
    const dispatch = useDispatch();

    const { loading, error, orders } = useSelector(state => state.myOrders || {});

    useEffect(() => {
        dispatch(myOrders());

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
    }, [dispatch, error]);

    return (
        <Fragment>
            <MetaData title={'My Orders'} />

            <h1 className="my-5">My Orders</h1>

            {loading ? <Loader /> : (
                <Fragment>
                    {!orders || orders.length === 0 ? (
                        <p className="mt-5">You have no orders yet.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Num of Items</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders?.map(order => (
                                        <tr key={order._id}>
                                            <td>{order._id}</td>
                                            <td>{order.orderItems ? order.orderItems.length : 0}</td>
                                            <td>${order.totalPrice}</td>
                                            <td className={order.orderStatus && String(order.orderStatus).includes('Delivered') ? 'greenColor' : 'redColor'}>
                                                {order.orderStatus}
                                            </td>
                                            <td>
                                                <Link to={`/order/${order._id}`} className="btn btn-primary">
                                                    <i className="fa fa-eye"></i>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Fragment>
            )}

        </Fragment>
    );
};

export default ListOrders;
