const express = require('express');
const { mockPayment} = require('../controllers/orderController')
const {Protect} = require('../middleware/authmiddleware')
const router = express.Router();

router.use(Protect)
router.post("/mock-payment",mockPayment)

module.exports = router;