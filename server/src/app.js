const express = require('express');
const {connectDB} = require('./config/db')
const healthRouter = require('./routes/healthRoutes');

const productRouter = require('./routes/productRoutes');


const app = express();
connectDB();
app.use(express.json());

app.use("/health",healthRouter);
app.use("/products",productRouter);


module.exports = app;