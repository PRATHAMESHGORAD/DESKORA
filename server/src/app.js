const express = require('express');
const router = require('./routes/healthRoutes');
const getHealth = require('./controllers/healthController');

const app = express();

app.use(express.json());

app.use("/health",getHealth);

module.exports = app;