const userModel = require('../models/user');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const {generateAccessTokens,generateRefreshTokens} = require('../utils/jwt');
const jwt = require('jsonwebtoken')

const register = asyncHandler(async (req,res)=>{
    const {name,email,password} = req.body;
    
    if(!name || !email || !password){
        return sendResponse(res,400,false,'all fields are required');
    }

    const existingEmail = await userModel.findOne({email});
    if(existingEmail){
        return sendResponse(res,409,false,'Email alredy registered');
    }
    

    const user = await userModel.create({name,email,password});
    const accessToken = generateAccessTokens(user._id,user.role);
    const refreshToken = generateRefreshTokens(user._id);
    user.refreshToken = refreshToken;
    await user.save({validateBeforeSave : false})
    res.cookie('refreshToken',refreshToken,{
        httpOnly:true,
        secure : process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge : 7 * 24 * 60 * 60 * 1000
    })

    return sendResponse(res,201,true,'user created successfully',{
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },accessToken
    })
})

const login = asyncHandler(async (req,res)=>{
    const {email,password}= req.body;
    if (!email || !password){
        return sendResponse(res,400,false,'invalid credentials');
    }
    const user = await userModel.findOne({email}).select('+password');

    if(!user || !await (user.comparePassword(password))){
        return sendResponse(res,401,false,'invalid credentials');
    }
     
    const accessToken = generateAccessTokens(user._id,user.role);
    const refreshToken = generateRefreshTokens(user._id);

    user.refreshToken = refreshToken;
    await user.save({validateBeforeSave : false})
    res.cookie('refreshToken',refreshToken,{
        httpOnly:true,
        secure : process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge : 7 * 24 * 60 * 60 * 1000
    })
    return sendResponse(res,200,true,'user logged successfully',{
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },accessToken
    })
})

const refreshAccessToken = asyncHandler(async (req, res) => {
    const token = req.cookies.refreshToken;

    if (!token) {
        return sendResponse(res, 401, false, 'No refresh token');
    }

    let decode;

    try {
        decode = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    } catch (error) {
        return sendResponse(res, 401, false, 'Invalid refresh token');
    }

    const user = await userModel.findById(decode.userId).select('+refreshToken');

    if (!user || user.refreshToken !== token) {
        return sendResponse(res, 401, false, 'Invalid refresh token');
    }

    const newAccessToken = generateAccessTokens(user._id, user.role);
    const newRefreshToken = generateRefreshTokens(user._id);

    user.refreshToken = newRefreshToken;

    await user.save({ validateBeforeSave: false });

    res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return sendResponse(res, 200, true, 'Tokens refreshed successfully', {
        accessToken: newAccessToken
    });
});


const logout = asyncHandler(async (req,res)=>{
    const token = req.cookies.refreshToken;
    if(token){
        const user = await userModel.findOne({refreshToken : token}).select('+refreshToken')
        if(user){
            user.refreshToken = null;
            await user.save({validateBeforeSave : false})
        }
    }
    res.clearCookie('refreshToken')
    return sendResponse(res,200,true,'successfully logged out')

})

module.exports = {register,login,refreshAccessToken,logout};