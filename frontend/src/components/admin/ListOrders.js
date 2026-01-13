import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import MetaData from '../layouts/MetaData';
import Loader from '../layouts/Loader';
import { getAllOrders, clearErrors } from '../../actions/orderActions';

const ListOrders = () => {
    const dispatch = useDispatch();

    const { loading, error, orders } = useSelector(state => state.allOrders || {});

    useEffect(() => {
        dispatch(getAllOrders());

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
    }, [dispatch, error]);

    return (
        <Fragment>
            <MetaData title={'All Orders'} />

            <div className="row">
                <div className="col-12 col-md-2">
                    <div className="card">
                        <div className="card-body">
                            <Link to="/admin/products" className="btn btn-primary btn-block">
                                <i className="fa fa-plus"></i> Products
                            </Link>
                            <Link to="/admin/product" className="btn btn-primary btn-block mt-2">
                                <i className="fa fa-plus"></i> New Product
                            </Link>
                            <Link to="/admin/orders" className="btn btn-primary btn-block mt-2">
                                <i className="fa fa-shopping-cart"></i> Orders
                            </Link>
                            <Link to="/admin/users" className="btn btn-primary btn-block mt-2">
                                <i className="fa fa-users"></i> Users
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-10">
                    <Fragment>
                        <h1 className="my-5">All Orders</h1>

                        {loading ? <Loader /> : (
                            <div className="table-responsive">
                                <table className="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>No of Items</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders?.map(order => (
                                            <tr key={order._id}>
                                                <td>{order._id}</td>
                                                <td>{order.orderItems?.length || 0}</td>
                                                <td>${order.totalPrice}</td>
                                                <td>
                                                    <p style={{
                                                        color: order.orderStatus && String(order.orderStatus).includes('Delivered') ? 'green' : 'red'
                                                    }}>
                                                        {order.orderStatus}
                                                    </p>
                                                </td>
                                                <td>
                                                    <Link to={`/admin/order/${order._id}`} className="btn btn-primary py-1 px-2">
                                                        <i className="fa fa-eye"></i>
                                                    </Link>
                                                    <button className="btn btn-danger py-1 px-2 ml-2">
                                                        <i className="fa fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </Fragment>
                </div>
            </div>
        </Fragment>
    );
};

export default ListOrders;
