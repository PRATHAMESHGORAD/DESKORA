const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const userModel = require('../models/user')

const Protect = asyncHandler(async (req,res,next)=>{
    const authHead = req.headers.authorization

    if(!authHead || !authHead.startsWith('Bearer ') ){
        return sendResponse(res,401,false,'Not authorized')
    }

    const token = authHead.split(' ')[1];
    let decode;
    try {
        decode = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    } catch (error) {
        return sendResponse(res,401,false,'invalide or expired access tokens ')
    }   
    req.user = await userModel.findById(decode.userId)

    if(!req.user){
        return sendResponse(res,401,false,'user not found')
    }

    next();
})

module.exports = {Protect}