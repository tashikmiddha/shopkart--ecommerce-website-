import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { getAdminProducts, deleteProduct, clearErrors } from '../../actions/productActions';
import { DELETE_PRODUCT_RESET } from '../../constants/productConstants';
import MetaData from '../layouts/MetaData';

const ListProducts = () => {
    const dispatch = useDispatch();
    const { loading, error } = useSelector(state => state.adminProducts);
    const products = useSelector(state => state.adminProducts?.products || []);
    const deleteProductState = useSelector(state => state.deleteProduct);
    const isDeleted = deleteProductState?.isDeleted ?? false;
    const deleteError = deleteProductState?.error;
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        dispatch(getAdminProducts());

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }

        if (deleteError) {
            toast.error(deleteError);
            dispatch(clearErrors());
        }

        if (isDeleted) {
            toast.success('Product deleted successfully');
            dispatch({ type: DELETE_PRODUCT_RESET });
        }
    }, [dispatch, error, deleteError, isDeleted]);

    const deleteProductHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    const filteredProducts = products?.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    return (
        <>
            <MetaData title={'All Products - Admin'} />
            <div className="row">
                <div className="col-12 col-md-2">
                    <div className="sidebar">
                        <a href="/admin/dashboard" className="btn btn-primary btn-block">
                            <i className="fa fa-tachometer"></i> Dashboard
                        </a>
                        <a href="/admin/products" className="btn btn-primary btn-block" style={{ backgroundColor: '#000' }}>
                            <i className="fa fa-product-hunt"></i> All Products
                        </a>
                        <a href="/admin/product" className="btn btn-primary btn-block">
                            <i className="fa fa-plus"></i> Add Product
                        </a>
                        <a href="/admin/orders" className="btn btn-primary btn-block">
                            <i className="fa fa-shopping-cart"></i> Orders
                        </a>
                        <a href="/admin/users" className="btn btn-primary btn-block">
                            <i className="fa fa-users"></i> Users
                        </a>
                        <a href="/admin/reviews" className="btn btn-primary btn-block">
                            <i className="fa fa-star"></i> Reviews
                        </a>
                    </div>
                </div>

                <div className="col-12 col-md-10">
                    <div className="my-4">
                        <h1 className="my-4">All Products</h1>
                        
                        <div className="mb-3">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="form-control"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ maxWidth: '300px' }}
                            />
                        </div>

                        {loading ? (
                            <div className="text-center">Loading...</div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-bordered table-hover">
                                    <thead className="thead-dark">
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Price</th>
                                            <th>Stock</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredProducts.length > 0 ? (
                                            filteredProducts.map(product => (
                                                <tr key={product._id}>
                                                    <td>{product._id}</td>
                                                    <td>{product.name}</td>
                                                    <td>${product.price}</td>
                                                    <td>{product.stock}</td>
                                                    <td>
                                                        <Link
                                                            to={`/admin/product/${product._id}`}
                                                            className="btn btn-primary btn-sm mr-2"
                                                            title="Edit"
                                                        >
                                                            <i className="fa fa-pencil"></i>
                                                        </Link>
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => deleteProductHandler(product._id)}
                                                            title="Delete"
                                                        >
                                                            <i className="fa fa-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center">
                                                    No products found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListProducts;

