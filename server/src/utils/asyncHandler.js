const asyncHandler =(register) => (req,res,next)=>{
    Promise.resolve(register(req,res,next)).catch(next);
}

module.exports = asyncHandler;