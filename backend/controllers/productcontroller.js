const Product = require('../models/product');
const Errorhandler = require('../utils/errorhandler');
const catchasyncerror = require('../middleware/catchassyncerror');
const Apifeatures = require('../utils/apifeatures');
const { cloudinary, isConfigured } = require('../config/cloudinary');

// api/v1/products?keyword:kd[GET]
exports.getproducts = catchasyncerror(async (req, res, next) => {
    const resperpage = 8;
    const productsCount = await Product.countDocuments();
    const apifeatures = new Apifeatures(Product.find(), req.query).search().filter();
    const filteredProductsCount = await apifeatures.query.clone().countDocuments();
    apifeatures.pagination(resperpage);
    const products = await apifeatures.query;
    res.status(200).json({
        success: true,
        products,
        productsCount,
        resPerPage: resperpage,
        filteredProductsCount
    });
});

// api/v1/admin/products[GET] - Get all products for admin
exports.getadminproducts = catchasyncerror(async (req, res, next) => {
    const products = await Product.find();
    res.status(200).json({
        success: true,
        products
    });
});

// api/v1/products/:id[GET]
exports.getsingleproduct = catchasyncerror(async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        return next(new Errorhandler('product not found', 404));
    }

    res.status(200).json({
        success: true,
        product
    });
});

// Helper function to upload image to Cloudinary
const uploadToCloudinary = async (buffer, mimetype) => {
    try {
        // Convert buffer to base64 data URI
        const base64Data = buffer.toString('base64');
        const dataUri = `data:${mimetype};base64,${base64Data}`;
        
        const result = await cloudinary.uploader.upload(dataUri, {
            folder: 'products',
            resource_type: 'auto',
            transformation: [
                { quality: 'auto:best' },
                { fetch_format: 'auto' }
            ]
        });
        
        return {
            public_id: result.public_id,
            url: result.secure_url
        };
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw error;
    }
};

//create new product =>/api/v1/admin/product/new[POST]
exports.newproduct = catchasyncerror(async (req, res, next) => {
    let images = [];
    
    console.log('=== New Product Upload ===');
    console.log('Files received:', req.files ? req.files.length : 0);
    console.log('Body fields:', Object.keys(req.body));
    
    const cloudinaryReady = isConfigured();
    console.log('Cloudinary configured:', cloudinaryReady);

    if (req.files && req.files.length > 0) {
        console.log('Processing uploaded files...');
        
        if (cloudinaryReady) {
            // Upload to Cloudinary
            for (let i = 0; i < req.files.length; i++) {
                const file = req.files[i];
                try {
                    console.log(`Uploading file ${i + 1}: ${file.originalname} (${file.size} bytes)`);
                    const imageData = await uploadToCloudinary(file.buffer, file.mimetype);
                    images.push(imageData);
                    console.log(`✅ File ${i + 1} uploaded successfully`);
                } catch (error) {
                    console.error(`❌ Error uploading file ${i + 1}:`, error.message);
                    return next(new Errorhandler('Error uploading image to Cloudinary: ' + error.message, 500));
                }
            }
        } else {
            // Fallback: Use base64 data URLs
            console.log('Cloudinary not configured, using base64 fallback');
            for (let i = 0; i < req.files.length; i++) {
                const file = req.files[i];
                images.push({
                    public_id: 'local_' + Date.now() + '_' + i,
                    url: `data:${file.mimetype};base64,${file.buffer.toString('base64')}`
                });
            }
        }
    } else {
        // If no images uploaded, use a placeholder
        console.log('No images uploaded, using placeholder');
        images.push({
            public_id: 'placeholder',
            url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
        });
    }

    const productData = {
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        category: req.body.category || 'Electronics',
        seller: req.body.seller,
        stock: req.body.stock,
        images: images,
        user: req.user.id
    };

    console.log('Creating product with data:', {
        name: productData.name,
        price: productData.price,
        imagesCount: productData.images.length
    });

    const product = await Product.create(productData);
    console.log('✅ Product created successfully:', product._id);

    res.status(201).json({
        success: true,
        product
    });
});

//update product => api/v1/admin/product/:id[PUT]
exports.updateproduct = catchasyncerror(async (req, res, next) => {
    let product = await Product.findById(req.params.id);

    if (!product) {
        return next(new Errorhandler('product not found', 404));
    }

    console.log('=== Update Product ===');
    const cloudinaryReady = isConfigured();

    // Handle image uploads if new files are provided
    let images = product.images || [];

    // Remove images marked for deletion
    if (req.body.imagesToDelete) {
        try {
            const imagesToDelete = JSON.parse(req.body.imagesToDelete);
            if (Array.isArray(imagesToDelete)) {
                // Delete from Cloudinary if configured
                if (cloudinaryReady) {
                    for (const img of imagesToDelete) {
                        if (img.public_id && !img.public_id.startsWith('local_')) {
                            try {
                                await cloudinary.uploader.destroy(img.public_id);
                                console.log(`Deleted image from Cloudinary: ${img.public_id}`);
                            } catch (err) {
                                console.error('Error deleting image from Cloudinary:', err);
                            }
                        }
                    }
                }
                // Filter out deleted images
                images = images.filter(img => !imagesToDelete.some(deleteImg => deleteImg.url === img.url));
            }
        } catch (err) {
            console.error('Error parsing imagesToDelete:', err);
        }
    }

    // Upload new images
    if (req.files && req.files.length > 0) {
        for (let i = 0; i < req.files.length; i++) {
            const file = req.files[i];
            try {
                if (cloudinaryReady) {
                    console.log(`Uploading new image ${i + 1}...`);
                    const imageData = await uploadToCloudinary(file.buffer, file.mimetype);
                    images.push(imageData);
                    console.log(`✅ New image ${i + 1} uploaded`);
                } else {
                    // Use base64 data URL
                    images.push({
                        public_id: 'local_' + Date.now() + '_' + i,
                        url: `data:${file.mimetype};base64,${file.buffer.toString('base64')}`
                    });
                }
            } catch (error) {
                console.error('Cloudinary upload error:', error);
                return next(new Errorhandler('Error uploading image to Cloudinary: ' + error.message, 500));
            }
        }
    }

    // Build update data
    const updateData = {
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        category: req.body.category || 'Electronics',
        seller: req.body.seller,
        stock: req.body.stock,
        images: images
    };

    product = await Product.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
        useFindAndModify: false
    });

    console.log('✅ Product updated:', product._id);

    res.status(200).json({
        success: true,
        product
    });
});

//api/v1/admin/product/:id[DELETE]
exports.deleteproduct = catchasyncerror(async (req, res, next) => {
    let product = await Product.findById(req.params.id);

    if (!product) {
        return next(new Errorhandler('product not found', 404));
    }

    // Delete images from Cloudinary
    const cloudinaryReady = isConfigured();
    if (cloudinaryReady && product.images) {
        for (const img of product.images) {
            if (img.public_id && !img.public_id.startsWith('local_')) {
                try {
                    await cloudinary.uploader.destroy(img.public_id);
                    console.log(`Deleted image from Cloudinary: ${img.public_id}`);
                } catch (err) {
                    console.error('Error deleting image from Cloudinary:', err);
                }
            }
        }
    }

    await product.deleteOne();

    res.status(200).json({
        success: true,
        message: 'product deleted successfully'
    });
});

//create a new review api/v1/review [PUT]/[POST]
exports.createproductreview = catchasyncerror(
    async (req, res, next) => {
        const { rating, comment, productid } = req.body;
        const review = {
            user: req.user._id,
            name: req.user.name,
            rating: Number(rating),
            comment
        };

        const product = await Product.findById(productid);
        const isreviewd = product.reviews.find(r => r.user && r.user.toString() === req.user._id.toString());

        if (isreviewd) {
            product.reviews.forEach(review => {
                if (review.user.toString() === req.user._id.toString()) {
                    review.comment = comment;
                    review.rating = rating;
                }
            });
        } else {
            product.reviews.push(review);
            product.numberofreviews = product.reviews.length;
        }

        product.ratings = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

        await product.save({ validateBeforeSave: false });
        res.status(200).json({
            success: true,
            review
        });
    }
);

//get product reviews api/v1/reviews [GET]
exports.getproductreviews = catchasyncerror(
    async (req, res, next) => {
        const product = await Product.findById(req.query.id);
        res.status(200).json({
            success: true,
            reviews: product.reviews
        });
    }
);

//delete product review api/v1/reviews [DELETE][pid,id]
exports.deleteproductreviews = catchasyncerror(
    async (req, res, next) => {
        const product = await Product.findById(req.query.productid);
        if (!product) {
            return next(new Errorhandler('product not found', 404));
        }
        const reviews = product.reviews.filter(review => review.user.toString() !== req.query.id.toString());
        const numberofreviews = reviews.length;
        const ratings = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

        await Product.findByIdAndUpdate(req.query.productid, {
            reviews,
            ratings,
            numberofreviews
        }, {
            new: true,
            runValidators: true,
            useFindAndModify: false
        });

        res.status(200).json({
            success: true
        });
    }
);

