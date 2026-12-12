const express = require('express');
const {register,login,refreshAccessToken,logout} = require('../controllers/authController');
const {Protect} = require('../middleware/authmiddleware')
const {adminOnly} = require('../middleware/adminmiddleware');

const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.post("/refresh",refreshAccessToken);
router.post("/logout",logout);

router.get("/me",Protect,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:'welcome the dashboard',
        data:{
            userId:req.user._id,
            name: req.user.name, email: req.user.email,
            role:req.user.role
        }
    })
});
router.get("/user",Protect,adminOnly,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:'welcome admin',
        data:{
            role:req.user.role,

        }
    })
})


module.exports = router;
 