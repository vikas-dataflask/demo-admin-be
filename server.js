require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');
const { seedDatabase } = require('./startup');

// Connect to MongoDB and start server
const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Initialize database structure
    await seedDatabase();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🏗️  Architecture: MCR (Models, Controllers, Routes)`);
      console.log(`🛍️  Product Comparison API: http://localhost:${PORT}/api/products/comparison-data`);
      console.log(`📝 Admin Panel: http://localhost:3000 (for adding products and data)`);
    });
  } catch (error) {
    console.error('❌ Server startup error:', error);
    process.exit(1);
  }
};

startServer(); 