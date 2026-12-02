const express = require('express');
const {addProduct,getProduct,getProductId,updateProduct,deleteProduct,limitProductPage,searchProducts,sortProducts,filterdProducts} = require('../controllers/productController');


const router = express.Router();

router.post("/",addProduct);
router.get("/",getProduct);
router.get("/paginated",limitProductPage);
router.get("/search",searchProducts);
router.get("/sort",sortProducts);
router.get("/filter",filterdProducts);
router.get("/:id",getProductId);
router.put("/:id",updateProduct)
router.delete("/:id",deleteProduct);

module.exports = router;

