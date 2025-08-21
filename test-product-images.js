const mongoose = require('mongoose');
const ProductSpecification = require('./models/ProductSpecification');

mongoose.connect('mongodb://localhost:27017/mep_design', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function checkProductImages() {
  try {
    console.log('🔍 Checking for products with images...');
    
    // Get all product specifications
    const allSpecs = await ProductSpecification.find().populate([
      { path: 'productId', select: 'name' },
      { path: 'manufacturerId', select: 'name' }
    ]);
    
    console.log(`📊 Total product specifications: ${allSpecs.length}`);
    
    // Check which ones have images
    const specsWithImages = allSpecs.filter(spec => spec.imageUrl);
    console.log(`🖼️ Specifications with images: ${specsWithImages.length}`);
    
    if (specsWithImages.length > 0) {
      console.log('\n📋 Sample products with images:');
      specsWithImages.slice(0, 5).forEach((spec, index) => {
        console.log(`${index + 1}. Product: ${spec.productId?.name || 'Unknown'}`);
        console.log(`   Manufacturer: ${spec.manufacturerId?.name || 'Unknown'}`);
        console.log(`   Image URL: ${spec.imageUrl}`);
        console.log(`   Created: ${spec.createdAt}`);
        console.log('');
      });
    } else {
      console.log('❌ No products with images found in database');
      console.log('💡 You need to upload images through the admin panel first');
    }
    
    // Check if uploads directory exists and has files
    const fs = require('fs');
    const path = require('path');
    const uploadsDir = path.join(__dirname, 'uploads');
    
    if (fs.existsSync(uploadsDir)) {
      const files = fs.readdirSync(uploadsDir);
      console.log(`📁 Uploads directory has ${files.length} files`);
      if (files.length > 0) {
        console.log('📄 Sample files:', files.slice(0, 5));
      }
    } else {
      console.log('❌ Uploads directory does not exist');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkProductImages(); 