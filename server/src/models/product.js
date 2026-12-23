const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name:{type:String,required:true},
    slug:{type:String,required:true,unique:true},
    discountPrice:{type:Number,require:true},
    description:{type:String,required:true},
    price:{type:Number,required:true},
    category:{type:String,required:true},
    
    images: 
        [
    {
        url: {type:String,required:true},
        isMain: {type:Boolean,default:false}
    }
    ],
    
    variants:[
        {
         color:{
         type:String,
         enum:["black","silver","white"],
         required:true
        },
        stock:{
         type:Number,
         required:true,
         min:0
        }
    }
    ],  
    
    ratings:{type:Number,required:true,min:0,max:5},
     ratingAvg:{
        type:Number,
        default:0
    },
    ratingCount:{
        type:Number,
        default:0
    },
    isActive:{
        type:Boolean,
        default:true,
        required:true
    }
},{timestamps:true})

const productModel = mongoose.model("product",productSchema);

module.exports = productModel;