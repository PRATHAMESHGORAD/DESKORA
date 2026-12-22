const express = require('express');
const { mockPayment,getMyOrders,getSingleOrder,getAllOrders,updateOrderStatus} = require('../controllers/orderController')
const {Protect} = require('../middleware/authmiddleware')
const{adminOnly} = require('../middleware/adminmiddleware')
const router = express.Router();

router.use(Protect)

router.post("/mock-payment",mockPayment)
router.get("/getMyOrders",getMyOrders)
router.get("/:orderId",getSingleOrder)
router.get("/",adminOnly,getAllOrders)
router.put("/:id/status",adminOnly,updateOrderStatus)

module.exports = router;