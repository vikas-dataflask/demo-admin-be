require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

// Import centralized API routes configuration
const { registerApiRoutes, generateApiDocumentation } = require('./config/apiRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static('uploads'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'MEP Design API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint with dynamic API documentation
app.get('/', (req, res) => {
  const apiDoc = generateApiDocumentation();
  res.json({
    message: 'MEP Design Automation API',
    version: '1.0.0',
    architecture: 'MCR (Models, Controllers, Routes)',
    documentation: apiDoc
  });
});

// Register all API routes using centralized configuration
registerApiRoutes(app);

// 404 handler
app.use('*', notFound);

// Global error handler
app.use(errorHandler);

module.exports = app; 