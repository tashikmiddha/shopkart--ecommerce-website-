const express = require("express");
const router = express.Router();
const multer = require("multer");
const { getproducts, getadminproducts, newproduct, updateproduct, getsingleproduct, deleteproduct, createproductreview, getproductreviews, deleteproductreviews } = require("../controllers/productcontroller");

const { isauthenticateuser, authorizeroles } = require("../middleware/auth");

// Multer configuration for file uploads
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

router.route('/products').get(getproducts);
router.route('/admin/products').get(isauthenticateuser, authorizeroles('admin'), getadminproducts);
router.route("/products/:id").get(getsingleproduct);
router.route("/admin/product/new").post(isauthenticateuser, authorizeroles('admin'), upload.any(), newproduct);
router.route("/admin/product/:id").put(isauthenticateuser, authorizeroles('admin'), upload.any(), updateproduct).delete(isauthenticateuser, authorizeroles('admin'), deleteproduct);

router.route("/review").put(isauthenticateuser, createproductreview);
router.route("/reviews").get(isauthenticateuser, getproductreviews).delete(isauthenticateuser, deleteproductreviews);

module.exports = router;

