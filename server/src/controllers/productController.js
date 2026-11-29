const {createProduct} = require('../services/productService');


const addProduct = async(req,res)=>{
    try{
        const productData  = req.body; 

        const product  = await createProduct(productData);

        res.status(201).json({
            success: true,
            message: 'product created',
            data: product

        });
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message,

        })
    }
}

module.exports = addProduct;