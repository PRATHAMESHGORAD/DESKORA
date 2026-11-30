const {createProduct,getAllProducts,getProductById,putProductById,deleteProductById} = require('../services/productService');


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

const getProduct = async(req,res)=>{
    try{
        const productData = req.query;
        const product = await getAllProducts(productData);
        res.status(200).json({
            success:true,
            message: 'product finded',
            data: product
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}
const getProductId = async(req,res)=>{
    try{
         const productId =  req.params.id;
        const product = await getProductById(productId);
        if(!product){
            res.status(404).json({
                success:false,
                message:'product id not exist'
            })
        }else{
            res.status(200).json({
                success:true,
                message:'product fetched',
                data:product
                
            })
        }
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    
}
const updateProduct = async(req,res)=>{
    try{
        const productId = req.params.id;
        const productData = req.body;

        const product = await putProductById(productData,productId);

        if(!product){
            res.status(404).json({
                success:false,
                message: 'product doesnot exist'
            })
        }else{
            res.status(200).json({
                success:true,
                message: 'product updated',
                data:product
            })
        }
    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

const deleteProduct = async(req,res)=>{
    try {
        const productId = req.params.id;
        const product = await deleteProductById(productId);
        if(!product){
            res.status(404).json({
                success:false,
                message:'prodcut doesnot exist'
            })
        }else{
            res.status(200).json({
                success:true,
                message:'product deleted',
                data:product
            })
        }
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports = {addProduct,getProduct,getProductId,updateProduct,deleteProduct};