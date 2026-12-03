const userModel = require('../models/user');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const {generateAccessTokens,generateRefreshTokens} = require('../utils/jwt');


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
    return sendResponse(res,201,true,'user created successfully',{
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },accessToken,refreshToken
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

    return sendResponse(res,200,true,'user logged successfully',{
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },accessToken,refreshToken
    })

    
})
module.exports = {register,login};