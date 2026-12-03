const express = require('express');
const {connectDB} = require('./config/db')
const healthRouter = require('./routes/healthRoutes');
const productRouter = require('./routes/productRoutes');
const authRouter = require('./routes/authRoutes');


const app = express();

app.use(express.json());

app.use("/health",healthRouter);
app.use("/products",productRouter);
app.use("/auth",authRouter);


module.exports = app;