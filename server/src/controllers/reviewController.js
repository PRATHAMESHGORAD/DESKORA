const reviewModel = require('../models/review')
const productModel = require('../models/product')
const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse')
 
const addReview = asyncHandler(async(req,res)=>{
    const {rating,comment} = req.body;
    const productId = req.params.id;
    const existingProduct = await reviewModel.findOne({product: productId,user: req.user._id})
    if(existingProduct){
        return sendResponse(res,400,false,'you alredy revied the product',)
    }
    const product = await productModel.findById(productId)
    console.log('Product ID:', productId)
    console.log('Product found:', product)
    if(!product){
        return sendResponse(res,404,false,'product is not found')
    }
    const review = await reviewModel.create({product: productId,user: req.user._id,rating,comment})
    const reviews = await reviewModel.find({product: productId})
    const avg = reviews.reduce((acc,r)=> acc+r.rating,0)/ reviews.length

    await productModel.findByIdAndUpdate(productId,{
         ratingAvg: avg.toFixed(1),
         ratingCount: reviews.length
    })
    return sendResponse(res,201,true,'review successfully added', review)
})
const getProductReview = asyncHandler(async(req,res)=>{
    const productId = req.params.id;
    const reviews = await reviewModel.find({product:productId}).populate('user')
    return sendResponse(res,200,true,'reviews fetched successfully',reviews)

})
const deleteReview = asyncHandler(async(req,res)=>{
    const productId = req.params.id;
    const reviews = await reviewModel.findOne({product: productId,user: req.user._id})
    if(!reviews){
        return sendResponse(res,404,false,'review not found',reviews)
    }
    await reviews.deleteOne()
    const delreview = await reviewModel.find({product: productId})
    
    let ratingAvg = 0 
    if(delreview.length  === 0){
            
         }else{
            const avg = delreview.reduce((acc,r)=> acc+r.rating,0)/ delreview.length
            ratingAvg = avg
         }
    await productModel.findByIdAndUpdate(productId,{
         ratingCount: delreview.length,ratingAvg
    })
    return sendResponse(res,200,true,'review deleted successfully',delreview)
})

module.exports = {addReview,getProductReview,deleteReview}