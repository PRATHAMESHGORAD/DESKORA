const sendResponse = (res,statusCode,success,message,data)=>{
    const response = {success,message}
    if(data !== undefined) {
    response.data = data;
    return res.status(statusCode).json(response);
    }
}
module.exports = sendResponse;