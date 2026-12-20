const orderModel = require('../models/order');
const cartModel = require('../models/cart')
const productModel = require('../models/product')
const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse');

const mockPayment = asyncHandler(async(req,res)=>{
    const {shoppingAddress} = req.body;
    const cart = await cartModel.findOne({user: req.user._id}).populate('items.product')
    console.log("Logged in user:", req.user._id);
console.log("Cart found:", cart);
    if(!cart || cart.items.length ===  0 ){
        return sendResponse(res,400,false,'cart is empty')
    }
    const totalAmount = cart.items.reduce((acc,item)=>{
        return acc + (item.product.discountPrice || item.product.price) * item.quantity
    },0)
    
    const order = await orderModel.create({
        user: req.user._id,
        items: cart.items.map(item => ({
            product: item.product._id,
            quantity: item.quantity,
            price:item.product.discountPrice || item.product.price
        })),
        totalAmount,
        shoppingAddress,
        status: 'confirmed',

    })
    await cartModel.findOneAndDelete({user: req.user._id})
    return sendResponse(res,201,true,'order placed successfully',order)
})
module.exports = {mockPayment}