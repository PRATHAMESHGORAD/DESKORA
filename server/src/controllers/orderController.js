const orderModel = require('../models/order');
const cartModel = require('../models/cart')
const productModel = require('../models/product')
const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse');

const mockPayment = asyncHandler(async(req,res)=>{
    const {shippingAddress} = req.body;
    const cart = await cartModel.findOne({user: req.user._id}).populate('items.product')
    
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
        shippingAddress,
        status: 'confirmed',

    })
    await cartModel.findOneAndDelete({user: req.user._id})
    return sendResponse(res,201,true,'order placed successfully',order)
})
const getMyOrders = asyncHandler(async(req,res)=>{
    const orders = await orderModel.find({user: req.user._id})
    if(orders.length === 0){
        return sendResponse(res,200,true,'orders are empty',orders)
    }
    return sendResponse(res,200,true,'orders fetched successfully',orders)

    const singleorder = await orderModel.findOne({user:req.user._id,_id:req.params.orderId})
})
module.exports = {mockPayment,getMyOrders}