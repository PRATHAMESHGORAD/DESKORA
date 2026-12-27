const {createProduct,getAllProducts,getProductById,putProductById,deleteProductById,limitProductsByPage,searchProductByName,sortProductByPrice,getFilteredProducts} = require('../services/productService');
const redis = require('../config/redis')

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
const limitProductPage = async(req,res)=>{
    try {
        const {page="1",limit="10"} = req.query;
        const pageNumber  = Number(page);
        const limitNumber = Number(limit);
        const  product = await limitProductsByPage(pageNumber,limitNumber);
        res.status(200).json({
            success:true,
            message: 'product page limted',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
 const searchProducts = async(req,res)=>{
    try {
        const productData = req.query;
        const product = await searchProductByName(productData);
        res.status(200).json({
            success:true,
            message: 'product name searched and finded successfully',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
 }
 const sortProducts = async(req,res)=>{
    try {
        const sortType = req.query;
        const product = await sortProductByPrice(sortType);
        res.status(200).json({
            success:true,
            message: 'product sorted ',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
 }
 const filterdProducts = async(req,res)=>{
    try {
        const productData = req.query;
        const {page="1",limit="10"} = req.query;
        const pageNumber  = Number(page);
        const limitNumber = Number(limit);
        const product= await getFilteredProducts(productData,pageNumber,limitNumber);
        res.status(200).json({
            success:true,
            message:'product filtered',
            data:product
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
 }

module.exports = {addProduct,getProduct,getProductId,updateProduct,deleteProduct,limitProductPage,searchProducts,sortProducts,filterdProducts};