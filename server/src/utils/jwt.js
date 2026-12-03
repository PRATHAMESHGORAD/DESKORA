const jwt = require('jsonwebtoken');

const generateAccessTokens =(userId,role) => {   //function
    return jwt.sign({userId,role},process.env.ACCESS_TOKEN_SECRET,{expiresIn: process.env.ACCESS_TOKEN_EXPIRES})

}

const generateRefreshTokens = (userId)=>{
    return jwt.sign({userId},process.env.REFRESH_TOKEN_SECRET,{expiresIn: process.env.REFRESH_TOKEN_EXPIRES})
}

module.exports = {generateAccessTokens,generateRefreshTokens}