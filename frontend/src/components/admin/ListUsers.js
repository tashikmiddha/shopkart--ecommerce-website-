import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import MetaData from '../layouts/MetaData';
import Loader from '../layouts/Loader';
import { getAllUsers, clearErrors } from '../../actions/userActions';

const ListUsers = () => {
    const dispatch = useDispatch();

    const { loading, error, users } = useSelector(state => state.allUsers);

    useEffect(() => {
        dispatch(getAllUsers());

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
    }, [dispatch, error]);

    return (
        <Fragment>
            <MetaData title={'All Users'} />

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
                        <h1 className="my-5">All Users</h1>

                        {loading ? <Loader /> : (
                            <div className="table-responsive">
                                <table className="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th>User ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users && users.map(user => (
                                            <tr key={user._id}>
                                                <td>{user._id}</td>
                                                <td>{user.name}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <p style={{
                                                        color: user.role === 'admin' ? 'green' : 'red'
                                                    }}>
                                                        {user.role}
                                                    </p>
                                                </td>
                                                <td>
                                                    <Link to={`/admin/user/${user._id}`} className="btn btn-primary py-1 px-2">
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

export default ListUsers;
