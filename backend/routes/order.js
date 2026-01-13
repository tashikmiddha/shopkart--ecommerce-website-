const express = require("express");
const router = express.Router();
const { neworder, getsingleorder, getallorder, allorders, updateorderadmin, deleteorderadmin } = require("../controllers/ordercontroller");

const { isauthenticateuser, authorizeroles } = require("../middleware/auth");

router.route('/order/new').post(isauthenticateuser, neworder);
router.route('/order/:id').get(isauthenticateuser, getsingleorder);
router.route('/orders/me').get(isauthenticateuser, getallorder);
router.route('/admin/orders').get(isauthenticateuser, authorizeroles('admin'), allorders);
router.route('/admin/updateorder/:id').put(isauthenticateuser, authorizeroles('admin'), updateorderadmin).delete(isauthenticateuser, authorizeroles('admin'), deleteorderadmin);

module.exports = router;

