const cartModel = require('../models/cart')
const productModel = require('../models/product')
const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse')


const getCart = asyncHandler(async(req,res)=>{
    const cart = await cartModel.findOne({user: req.user._id}).populate('items.product');
    if(!cart){
        return sendResponse(res,200,true,'cart is empty',{items: []})
    }
    return sendResponse(res,200,true,'cart is fetched',cart)
})

const addCart = asyncHandler(async(req,res)=>{
    const {productId,quantity=1} = req.body;
    if(!productId){
        return sendResponse(res,400,false,'product id is require')
    }
    const product = await productModel.findById(productId)
    if(!product){
        return sendResponse(res,404,false,'product not available')
    }
    
})
module.exports = {getCart,addCart}