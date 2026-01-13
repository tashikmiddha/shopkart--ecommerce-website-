import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import MetaData from '../layouts/MetaData';
import { updateProduct, getProductDetails, clearErrors } from '../../actions/productActions';
import { UPDATE_PRODUCT_RESET } from '../../constants/productConstants';

const UpdateProduct = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [stock, setStock] = useState(0);
    const [seller, setSeller] = useState('');
    const [images, setImages] = useState([]);
    const [imagesPreview, setImagesPreview] = useState([]);
    const [oldImages, setOldImages] = useState([]);
    const [imagesToDelete, setImagesToDelete] = useState([]);

    const categories = [
        'Electronics',
        'Cameras',
        'Laptop',
        'Home',
        'Clothes/Shoes',
        'Accessories',
        'Headphones',
        'Food',
        'Sports',
        'Outdoor',
        'Beauty/Health'
    ];

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const { error, product } = useSelector(state => state.productDetails);
    const { loading, error: updateError, isUpdated } = useSelector(state => state.updateProduct);

    useEffect(() => {
        if (product && product._id !== id) {
            dispatch(getProductDetails(id));
        } else if (product && product._id === id) {
            setName(product.name || '');
            setPrice(product.price || 0);
            setDescription(product.description || '');
            setCategory(product.category || '');
            setStock(product.stock || 0);
            setSeller(product.seller || '');
            setOldImages(product.images || []);
        }

        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }

        if (updateError) {
            toast.error(updateError);
            dispatch(clearErrors());
        }

        if (isUpdated) {
            navigate('/admin/products');
            toast.success('Product updated successfully');
            dispatch({ type: UPDATE_PRODUCT_RESET });
        }
    }, [dispatch, error, updateError, isUpdated, id, product, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.set('name', name);
        formData.set('price', price);
        formData.set('description', description);
        formData.set('category', category);
        formData.set('stock', stock);
        formData.set('seller', seller);

        // Append new images as files (not base64 data URLs)
        images.forEach(image => {
            if (image instanceof File) {
                formData.append('images', image);
            }
        });

        // Append images to delete
        if (imagesToDelete.length > 0) {
            formData.set('imagesToDelete', JSON.stringify(imagesToDelete));
        }

        dispatch(updateProduct(id, formData));
    };

    const onChange = e => {
        const files = Array.from(e.target.files);

        // Check file size (max 2MB)
        for (const file of files) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error('File size should be less than 2MB');
                return;
            }
        }

        // Limit to max 5 images total
        if (files.length + oldImages.length - imagesToDelete.length > 5) {
            toast.error('Maximum 5 images allowed');
            return;
        }

        setImagesPreview([]);
        setImages([]);

        files.forEach(file => {
            const reader = new FileReader();

            reader.onload = () => {
                if (reader.readyState === 2) {
                    setImagesPreview(oldArray => [...oldArray, reader.result]);
                }
            };

            reader.readAsDataURL(file);
            // Store the actual File object, not the base64 string
            setImages(oldArray => [...oldArray, file]);
        });
    };

    const removeImage = (imageUrl, index) => {
        // Check if it's an old image or a new image
        if (index < oldImages.length) {
            // Mark old image for deletion
            const imageToDelete = oldImages[index];
            setImagesToDelete([...imagesToDelete, imageToDelete]);
            const updatedOldImages = [...oldImages];
            updatedOldImages.splice(index, 1);
            setOldImages(updatedOldImages);
        } else {
            // Remove new image preview
            const newIndex = index - oldImages.length;
            const updatedImagesPreview = [...imagesPreview];
            updatedImagesPreview.splice(newIndex, 1);
            setImagesPreview(updatedImagesPreview);
            const updatedImages = [...images];
            updatedImages.splice(newIndex, 1);
            setImages(updatedImages);
        }
    };

    return (
        <>
            <MetaData title={'Update Product'} />
            <div className="row">
                <div className="col-12 col-md-2">
                    <div className="sidebar">
                        <a href="/admin/dashboard" className="btn btn-primary btn-block">
                            <i className="fa fa-tachometer"></i> Dashboard
                        </a>
                        <a href="/admin/products" className="btn btn-primary btn-block">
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
                    <>
                        <div className="wrapper my-5">
                            <form className="shadow-lg" onSubmit={submitHandler} encType='multipart/form-data'>
                                <h1 className="mb-4">Update Product</h1>

                                <div className="form-group">
                                    <label htmlFor="name_field">Name</label>
                                    <input
                                        type="text"
                                        id="name_field"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="price_field">Price</label>
                                    <input
                                        type="text"
                                        id="price_field"
                                        className="form-control"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="description_field">Description</label>
                                    <textarea
                                        className="form-control"
                                        id="description_field"
                                        rows="8"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    ></textarea>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="category_field">Category</label>
                                    <select
                                        className="form-control"
                                        id="category_field"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        {categories.map(category => (
                                            <option key={category} value={category}>{category}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="stock_field">Stock</label>
                                    <input
                                        type="number"
                                        id="stock_field"
                                        className="form-control"
                                        value={stock}
                                        onChange={(e) => setStock(e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="seller_field">Seller Name</label>
                                    <input
                                        type="text"
                                        id="seller_field"
                                        className="form-control"
                                        value={seller}
                                        onChange={(e) => setSeller(e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Images</label>

                                    <div className='custom-file'>
                                        <input
                                            type='file'
                                            name='product_images'
                                            className='custom-file-input'
                                            id='customFile'
                                            onChange={onChange}
                                            multiple
                                        />
                                        <label className='custom-file-label' htmlFor='customFile'>
                                            Choose Images
                                        </label>
                                    </div>

                                    {/* Show old images with delete option */}
                                    {oldImages.map((img, index) => (
                                        <div key={index} style={{ display: 'inline-block', position: 'relative', margin: '10px 5px' }}>
                                            <img
                                                src={img.url}
                                                key={img.url}
                                                alt="Old Image Preview"
                                                className="mt-3"
                                                width="55"
                                                height="52"
                                                style={{ objectFit: 'cover' }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(img.url, index)}
                                                style={{
                                                    position: 'absolute',
                                                    top: 5,
                                                    right: 5,
                                                    background: 'red',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '50%',
                                                    width: '20px',
                                                    height: '20px',
                                                    cursor: 'pointer',
                                                    fontSize: '12px'
                                                }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}

                                    {/* Show new image previews with delete option */}
                                    {imagesPreview.map((img, index) => (
                                        <div key={index} style={{ display: 'inline-block', position: 'relative', margin: '10px 5px' }}>
                                            <img
                                                src={img}
                                                key={img}
                                                alt="New Image Preview"
                                                className="mt-3"
                                                width="55"
                                                height="52"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(img, oldImages.length + index)}
                                                style={{
                                                    position: 'absolute',
                                                    top: 5,
                                                    right: 5,
                                                    background: 'red',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '50%',
                                                    width: '20px',
                                                    height: '20px',
                                                    cursor: 'pointer',
                                                    fontSize: '12px'
                                                }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    id="login_button"
                                    type="submit"
                                    className="btn btn-block py-3"
                                    disabled={loading ? true : false}
                                >
                                    UPDATE
                                </button>
                            </form>
                        </div>
                    </>
                </div>
            </div>
        </>
    );
};

export default UpdateProduct;

