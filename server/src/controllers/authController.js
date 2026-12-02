const userModel = require('../models/user');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const register = asyncHandler(async (req,res)=>{
    const {name,email,password} = req.body;
    

    const existingEmail = await userModel.findOne({email});
    if(existingEmail){
        return sendResponse(res,409,false,'Email alredy registered');
    }
    if(!name || !email || !password){
        return sendResponse(res,400,false,'all fiels are required');
    }

    const user = await userModel.create({name,email,password});
    return sendResponse(res,201,true,'user created successfully',{
        user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    })
})

module.exports = register;