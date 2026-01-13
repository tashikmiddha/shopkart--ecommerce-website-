const Order = require("../models/order");
const Product = require("../models/product");
const ErrorHandler = require("../utils/errorhandler");
const catchasyncerrors = require("../middleware/catchassyncerror");

// Create an order /api/v1/order/new 
exports.neworder = catchasyncerrors(
    async (req, res) => {
        const order = await Order.create({
            shippingInfo: req.body.shippingInfo,
            orderItems: req.body.orderItems,
            paymentInfo: req.body.paymentInfo,
            itemsPrice: req.body.itemsPrice,
            taxPrice: req.body.taxPrice,
            shippingPrice: req.body.shippingPrice,
            totalPrice: req.body.totalPrice,
            user: req.user._id,
            paidAt: req.body.paymentInfo?.status === 'succeeded' ? Date.now() : null
        });

        res.status(201).json({
            success: true,
            order
        });
    }
);

// Get a single order /api/v1/order/:id
exports.getsingleorder = catchasyncerrors(
    async (req, res, next) => {
        const order = await Order.findById(req.params.id).populate('user', "name email");
        if (!order) {
            return next(new ErrorHandler("no order found with this id", 404));
        }

        res.status(200).json({
            success: true,
            order
        });
    }
);

// Get all order /api/v1/orders/me
exports.getallorder = catchasyncerrors(
    async (req, res, next) => {
        const orders = await Order.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            orders
        });
    }
);

// Admin routes

// Get all orders - admin => /api/v1/admin/orders
exports.allorders = catchasyncerrors(
    async (req, res, next) => {
        const orders = await Order.find();
        let totalamount = 0;
        orders.forEach(order => {
            totalamount = totalamount + order.totalPrice;
        });
        res.status(200).json({
            success: true,
            totalamount,
            orders
        });
    }
);

// Update process order -admin /api/v1/admin/updateorder/:id
exports.updateorderadmin = catchasyncerrors(
    async (req, res, next) => {
        const order = await Order.findById(req.params.id);
        if (order.orderstatus === 'Delivered') {
            return next(new ErrorHandler("order already delivered", 400));
        }
        order.orderItems.forEach(async item => {
            await updatestock(item.product, item.quantity);
        });
        order.orderStatus = req.body.status;
        order.deliveredAt = Date.now();
        await order.save();
        res.status(200).json({
            success: true
        });
    }
);

// Update stock function
async function updatestock(id, quantity) {
    const product = await Product.findById(id);
    product.stock = product.stock - quantity;
    await product.save({
        validateModifiedOnly: false
    });
}

// Delete order admin /api/v1/admin/updateorder/:id
exports.deleteorderadmin = catchasyncerrors(
    async (req, res, next) => {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return next(new ErrorHandler("no order found with this id", 404));
        }
        await order.remove();
        res.status(200).json({
            success: true,
        });
    }
);

