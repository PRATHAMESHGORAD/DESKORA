const errorMiddleware = (err,req,res,next)=>{
    console.log('Error name:', err.name)
console.log('Error message:', err.message)
    let statusCode = err.statusCode || 500;
    let message = err.message || 'internal server error'

    if(err.name === 'CastError'){
        message = 'Resource not found'
        statusCode = 404
    }
   
    if(err.code === 11000){
        message = `${Object.keys(err.keyValue)} alredy exist`
        statusCode = 400
    }

    if(err.name ===  'JsonWebTokenError'){
        message = 'invalid token'
        statusCode = 401
    }
    if(err.name === 'TokenExpiredError'){
        message = 'token expired'
        statusCode = 401
    }

    res.status(statusCode).json({
        success:false,
        message,
         ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    })
}
module.exports = errorMiddleware