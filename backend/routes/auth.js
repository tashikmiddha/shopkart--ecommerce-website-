const express = require("express");
const router = express.Router();
const { registeruser, loginuser, logout, getuserprofile, updatepassword, updateuserprofile, allusers, getuserdetails, updateuserbyadmin, deleteuserbyadmin, forgotpassword, resetpassword } = require("../controllers/authcontroller");

const { isauthenticateuser, authorizeroles } = require("../middleware/auth");
const multer = require("multer");

// Multer configuration for file uploads
const storage = multer.memoryStorage();
// Limit file size to 5MB to prevent ENAMETOOLONG errors
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

router.route('/register').post(upload.single('avatar'), registeruser);
router.route('/login').post(loginuser);
router.route('/logout').post(logout);
router.route('/me').get(isauthenticateuser, getuserprofile);
router.route('/password/update').put(isauthenticateuser, updatepassword);
router.route('/me/update').put(isauthenticateuser, updateuserprofile);
router.route('/admin/users').get(isauthenticateuser, authorizeroles('admin'), allusers);
router.route('/admin/user/:id').get(isauthenticateuser, authorizeroles('admin'), getuserdetails);
router.route('/admin/update/:id').get(isauthenticateuser, authorizeroles('admin'), updateuserbyadmin).delete(isauthenticateuser, authorizeroles('admin'), deleteuserbyadmin);

router.route('/password/forgot').post(forgotpassword);
router.route("/password/reset/:token").post(resetpassword);

module.exports = router;

