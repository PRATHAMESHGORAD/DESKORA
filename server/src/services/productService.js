const Product = require('../models/product')

const createProduct = async (productData) =>{
    const product = await Product.create(productData);

    return product;
}

const getAllProducts = async (productData)=>{
    const product = await Product.find(productData);
    return product;
}


const getProductById = async (productId)=>{
    const product = await Product.findById(productId);
    return product;
}

const putProductById = async (productData,productId)=>{
    const product = await Product.findByIdAndUpdate(productId,productData,{new:true,runValidators:true});
    return product;
}

const deleteProductById = async(productId)=>{
    const product = await Product.findByIdAndDelete(productId);
    return product;
}
module.exports = {createProduct,getAllProducts,getProductById,putProductById,deleteProductById};