
const {
    createProduct,
    getAllProducts,
    getProductById,
    putProductById,
    deleteProductById,
    limitProductsByPage,
    searchProductByName,
    sortProductByPrice,
    getFilteredProducts
} = require('../services/productService');

const redis = require('../config/redis');

const CACHE_TTL = 300;

const clearProductListCache = async () => {
    try {
        const keys = await redis.keys('products:*');

        if (keys.length > 0) {
            await redis.del(...keys);
        }
    } catch (err) {
        console.log('Redis cache clear error:', err.message);
    }
};

const saveCache = async (key, data) => {
    try {
        await redis.setex(key, CACHE_TTL, JSON.stringify(data));
    } catch (err) {
        console.log('Redis SET error:', err.message);
    }
};

const addProduct = async (req, res) => {
    try {
        const productData = req.body;
        const product = await createProduct(productData);

        await clearProductListCache();

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const getProduct = async (req, res) => {
    try {
        const productData = req.query;
        const cacheKey = `products:${JSON.stringify(req.query)}`;

        try {
            const cached = await redis.get(cacheKey);

            if (cached) {
                return res.status(200).json({
                    success: true,
                    message: 'Products fetched from cache',
                    data: JSON.parse(cached)
                });
            }
        } catch (err) {
            console.log('Redis GET error:', err.message);
        }

        const product = await getAllProducts(productData);

        await saveCache(cacheKey, product);

        res.status(200).json({
            success: true,
            message: 'Products fetched successfully',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const getProductId = async (req, res) => {
    try {
        const productId = req.params.id;
        const cacheKey = `product:${productId}`;

        try {
            const cached = await redis.get(cacheKey);

            if (cached) {
                return res.status(200).json({
                    success: true,
                    message: 'Product fetched from cache',
                    data: JSON.parse(cached)
                });
            }
        } catch (err) {
            console.log('Redis GET error:', err.message);
        }

        const product = await getProductById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        await saveCache(cacheKey, product);

        res.status(200).json({
            success: true,
            message: 'Product fetched successfully',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const productData = req.body;

        const product = await putProductById(productData, productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        await clearProductListCache();

        try {
            await redis.del(`product:${productId}`);
        } catch (err) {
            console.log('Redis DELETE error:', err.message);
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await deleteProductById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        await clearProductListCache();

        try {
            await redis.del(`product:${productId}`);
        } catch (err) {
            console.log('Redis DELETE error:', err.message);
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const limitProductPage = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const products = await limitProductsByPage(pageNumber, limitNumber);

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const searchProducts = async (req, res) => {
    try {
        const productData = req.query;
        const products = await searchProductByName(productData);

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const sortProducts = async (req, res) => {
    try {
        const sortType = req.query.sort;
        const products = await sortProductByPrice(sortType);

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const filterdProducts = async (req, res) => {
    try {
        const productData = req.query;
        const { page = 1, limit = 10 } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const products = await getFilteredProducts(
            productData,
            pageNumber,
            limitNumber
        );

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = {
    addProduct,
    getProduct,
    getProductId,
    updateProduct,
    deleteProduct,
    limitProductPage,
    searchProducts,
    sortProducts,
    filterdProducts
};
