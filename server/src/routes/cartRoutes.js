const express = require('express');
const {getCart,addCart,updateCart,removeCart} = require('../controllers/cartController')
const {Protect} = require('../middleware/authmiddleware')
const router = express.Router();

router.use(Protect)

router.get("/cart",getCart);
router.post("/addcart",addCart);
router.put("/updatecart",updateCart);
router.delete("/removecart",removeCart);

module.exports = router;