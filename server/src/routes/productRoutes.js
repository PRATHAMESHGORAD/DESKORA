const express = require('express');
const {addProduct,getProduct,getProductId,updateProduct,deleteProduct} = require('../controllers/productController');


const router = express.Router();

router.post("/",addProduct);
router.get("/",getProduct);
router.get("/:id",getProductId);
router.put("/:id",updateProduct)
router.delete("/:id",deleteProduct);
module.exports = router;

