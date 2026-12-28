const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const healthRouter = require('./routes/healthRoutes');
const productRouter = require('./routes/productRoutes');
const authRouter = require('./routes/authRoutes');
const cartRouter = require('./routes/cartRoutes');
const orderRouter = require('./routes/orderRoutes');
const reviewRouter = require('./routes/reviewRoutes');
const errorMiddleware = require('./middleware/errormiddleware');

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(morgan('dev'));

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.use("/health", healthRouter);
app.use("/products", productRouter);
app.use("/auth", authRouter);
app.use("/api", cartRouter);
app.use("/orders", orderRouter);
app.use("/review", reviewRouter);

app.use(errorMiddleware);

module.exports = app;