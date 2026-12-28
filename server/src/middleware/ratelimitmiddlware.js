
const rateLimit = require('express-rate-limit');

const apiRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});

const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: {
        success: false,
        message: 'Too many attempts. Please try again later.'
    }
});

module.exports = {
    apiRateLimit,
    authRateLimit
};
