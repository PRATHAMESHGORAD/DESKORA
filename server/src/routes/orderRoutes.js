const express = require('express');
const { mockPayment,getMyOrders} = require('../controllers/orderController')
const {Protect} = require('../middleware/authmiddleware')
const router = express.Router();

router.use(Protect)
router.post("/mock-payment",mockPayment)
router.get("/getMyOrders",getMyOrders)

module.exports = router;