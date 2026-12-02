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

const getFilteredProducts= async(productData,page=1,limit=10)=>{
   const {category,minPrice,maxPrice,search,sortType} = productData;
   const filter={};
   const sortOptions = {
        newest: {createdAt: -1},
        'price-low': {price:1},
        'price-high':{price:-1}
    }
    const sortBy = sortOptions[sortType]||sortOptions.newest;
   if(category){
        filter.category = category;
   }
   if(minPrice || maxPrice){
    filter.price= {};
   }
   if(minPrice){filter.price.$gte = Number(minPrice);}
   if(maxPrice){filter.price.$lte = Number(maxPrice);}
   if(search){
    filter.name = {$regex:search,$options: "i"}
   }
   const skip = ((page-1)*limit)
   
   const totalProducts = await Product.countDocuments(filter);
   const totalPages = Math.ceil(totalProducts/limit);
   const currentPage = page;

   const product = await Product.find(filter).sort(sortBy).skip(skip).limit(limit);
   return {product,totalProducts,totalPages,currentPage,limit};
}
module.exports = {createProduct,getAllProducts,getProductById,putProductById,deleteProductById,limitProductsByPage,searchProductByName,sortProductByPrice,getFilteredProducts};