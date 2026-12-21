const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true
    },
    quantity:{type:Number,required:true},
    price:{type:Number,required:true}
})
const orderSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    items:[orderItemSchema],
    totalAmount:{type:Number,required:true},
    shippingAddress:{
        street:String,
        city:String,
        state:String,
        pincode:String
    },
    status:{
        type:String,
        enum:['pending','confirmed','delivered','shipped','cancelled'],
        default:'pending'
    },
    paymentInfo:{
        razorpayOrderId:String,
        razorpayPaymentId:String,
        status:{
            type:String,
            enum:['pending','paid','failed'],
            default:'pending'
        },

    }



},{timestamps:true})
const orderModel = mongoose.model("order",orderSchema);
module.exports = orderModel