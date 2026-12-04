require('dotenv').config();
const app = require('./src/app');
const {connectDB} = require('./src/config/db')


const startServer = async()=>{
      await connectDB();
      app.listen(5000, ()=>{
     console.log("server is running");
});
}
 
startServer();

