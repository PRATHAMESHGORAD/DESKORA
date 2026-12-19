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

    let cart = await cartModel.findOne({user: req.user._id});
    if(!cart){
        cart = await cartModel.create({user: req.user._id,items: [{product:productId,quantity}]})
    }else{
        const existingItem = cart.items.find(item => item.product.toString() === productId)
        if(existingItem){
            existingItem.quantity += quantity
        }else{
            cart.items.push({product:productId,quantity})
        }
        await cart.save()
    }
    return sendResponse(res,200,true,'cart added successfully',cart)
})

const updateCart = asyncHandler(async(req,res)=>{
    const cart = await cartModel.findOne({user: req.user._id})
    if(!cart){
        return sendResponse(res,404,false,'cart doesnot exist')
    }
    const {productId,quantity=1} = req.body;
    const Item = cart.items.find(item => item.product.toString() === productId)
    if(!Item){
        return sendResponse (res,404,false,'items doenot exist ')
    }else{
        Item.quantity = quantity
    }
    await cart.save()
    return sendResponse(res,200,true,'cart updated successfully',cart)
})

const removeCart = asyncHandler(async(req,res)=>{
    const cart = await cartModel.findOne({user: req.user._id})
    if(!cart){
        return sendResponse(res,404,false,'cart doesnot exist')
    }
    const {productId} = req.body;
    const ItemIndex = cart.items.findIndex(item => item.product.toString() === productId)
    if(ItemIndex === -1){
        return sendResponse(res,404,false,'product doesnot exist')
    }else{
        cart.items.splice(ItemIndex,1)
    }
    await cart.save()
    return sendResponse(res,200,true,'cart removed successfully',cart)
})
module.exports = {getCart,addCart,updateCart,removeCart}