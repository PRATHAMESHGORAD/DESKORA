const Product = require('../models/product')

const createProduct = async (productData) =>{
    const product = await Product.create(productData);

    return product;
}

module.exports = {createProduct};