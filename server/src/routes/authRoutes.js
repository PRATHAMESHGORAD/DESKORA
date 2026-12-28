const express = require('express');
const { register, login, refreshAccessToken, logout } = require('../controllers/authController');
const { authRateLimit, apiRateLimit } = require('../middleware/ratelimitmiddlware');
const { Protect } = require('../middleware/authmiddleware');
const { adminOnly } = require('../middleware/adminmiddleware');

const router = express.Router();

router.use(apiRateLimit);

router.post("/register", authRateLimit, register);
router.post("/login", authRateLimit, login);
router.post("/refresh", authRateLimit, refreshAccessToken);
router.post("/logout", Protect, logout);

router.get("/me", Protect, (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'welcome the dashboard',
        data: {
            userId: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.get("/user", Protect, adminOnly, (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'welcome admin',
        data: {
            role: req.user.role
        }
    });
});

module.exports = router;