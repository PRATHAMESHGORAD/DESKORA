const express = require('express');
const {register,login,refreshAccessToken} = require('../controllers/authController');
const {Protect} = require('../middleware/authmiddleware')

const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.post("/refresh",refreshAccessToken);

router.get("/me",Protect);

module.exports = router;
