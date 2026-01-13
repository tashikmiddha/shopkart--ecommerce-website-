import React, { Fragment, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import MetaData from '../layouts/MetaData';
import Loader from '../layouts/Loader';
import { getUserDetails, clearErrors } from '../../actions/userActions';

const UserDetails = () => {
    const dispatch = useDispatch();
    const { id } = useParams();

    const { loading, error, user } = useSelector(state => state.userDetails || {});
    const { user: authUser } = useSelector(state => state.auth || {});

    useEffect(() => {
        dispatch(getUserDetails(id));

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
    }, [dispatch, id, error]);

    return (
        <Fragment>
            <MetaData title={'User Details'} />

            <div className="row">
                <div className="col-12 col-md-2">
                    <div className="card">
                        <div className="card-body">
                            <Link to="/admin/users" className="btn btn-primary btn-block">
                                <i className="fa fa-arrow-left"></i> Back to Users
                            </Link>
                            <Link to="/admin/products" className="btn btn-primary btn-block mt-2">
                                <i className="fa fa-plus"></i> Products
                            </Link>
                            <Link to="/admin/orders" className="btn btn-primary btn-block mt-2">
                                <i className="fa fa-shopping-cart"></i> Orders
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-10">
                    <Fragment>
                        <h1 className="my-5">User Details</h1>

                        {loading ? <Loader /> : (
                            <div className="user-details">
                                <div className="card mb-4">
                                    <div className="card-header bg-primary text-white">
                                        <h5>User Information</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <p><strong>User ID:</strong> {user?._id}</p>
                                                <p><strong>Name:</strong> {user?.name}</p>
                                                <p><strong>Email:</strong> {user?.email}</p>
                                            </div>
                                            <div className="col-md-6">
                                                <p><strong>Role:</strong> 
                                                    <span className={`badge ${user?.role === 'admin' ? 'badge-danger' : 'badge-info'} ml-2`}>
                                                        {user?.role?.toUpperCase()}
                                                    </span>
                                                </p>
                                                <p><strong>Joined:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="card-header bg-success text-white">
                                        <h5>Actions</h5>
                                    </div>
                                    <div className="card-body">
                                        <Link to={`/admin/update/${user?._id}`} className="btn btn-warning mr-2">
                                            <i className="fa fa-edit"></i> Edit User
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Fragment>
                </div>
            </div>
        </Fragment>
    );
};

export default UserDetails;

