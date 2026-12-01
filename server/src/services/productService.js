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

const limitProductsByPage = async(page=1,limit=10)=>{
    const skip = ((page-1)*limit);
    const product = await Product.find().skip(skip).limit(limit);
    return product;
}

const searchProductByName = async(productData) => {
    const {search} = productData;
    const product = await Product.find({
        name:{
            $regex: search ,
            $options: "i"
        }
    });
    return product;
}

const sortProductByPrice = async (productData)=>{
    const {sortType} = productData;
    const sortOptions= {
        newest: {createdAt: -1},
        'price-low': {price:1},
        'price-high':{price:-1}
    }
    
    const sortBy = sortOptions[sortType]||sortOptions.newest;

    const  product = await Product.find().sort(sortBy);
    return product;
}
module.exports = {createProduct,getAllProducts,getProductById,putProductById,deleteProductById,limitProductsByPage,searchProductByName,sortProductByPrice};