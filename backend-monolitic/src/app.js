const express = require('express'); 
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const app = express(); 
const connectDB = require('./config/db.js');

const routes = require('./routes/index.route.js');
const errorHandler = require('./middlewares/error.middleware.js');

// Connect to Database
connectDB();

// Global Middlewares
app.use(express.json()); 
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// API Routes
app.use('/api', routes);

// Error Handling Middleware (must always be registered after routes)
app.use(errorHandler);

module.exports = app;
