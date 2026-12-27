require('dotenv').config();
const app = require('./src/app');
const redis = require('./src/config/redis')
const {connectDB} = require('./src/config/db')


const startServer = async()=>{
      await connectDB();
      await redis.connect();
      app.listen(5000, ()=>{
     console.log("server is running");
});
}

 
startServer();

