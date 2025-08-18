const axios = require('axios');

async function analyzeMissingTemplates() {
  try {
    // Get all products from database
    const productsResponse = await axios.get('http://localhost:3001/api/products');
    const products = productsResponse.data.data;
    
    // Get all available templates
    const templatesResponse = await axios.get('http://localhost:3001/api/product-specifications/product-types');
    const availableTemplates = templatesResponse.data.data;
    
    // Extract unique product names from database
    const productNames = new Set();
    products.forEach(discipline => {
      discipline.subcategories.forEach(subcategory => {
        subcategory.products.forEach(product => {
          productNames.add(product.name);
        });
      });
    });
    
    console.log('=== PRODUCT TEMPLATE ANALYSIS ===\n');
    console.log(`Total products in database: ${productNames.size}`);
    console.log(`Total available templates: ${availableTemplates.length}\n`);
    
    // Find missing templates
    const missingTemplates = [];
    const existingTemplates = [];
    
    productNames.forEach(productName => {
      if (availableTemplates.includes(productName)) {
        existingTemplates.push(productName);
      } else {
        missingTemplates.push(productName);
      }
    });
    
    console.log('=== EXISTING TEMPLATES ===');
    existingTemplates.sort().forEach(template => {
      console.log(`✅ ${template}`);
    });
    
    console.log('\n=== MISSING TEMPLATES ===');
    if (missingTemplates.length === 0) {
      console.log('🎉 All products have templates!');
    } else {
      missingTemplates.sort().forEach(product => {
        console.log(`❌ ${product}`);
      });
    }
    
    console.log(`\n=== SUMMARY ===`);
    console.log(`✅ Templates available: ${existingTemplates.length}`);
    console.log(`❌ Templates missing: ${missingTemplates.length}`);
    console.log(`📊 Coverage: ${((existingTemplates.length / productNames.size) * 100).toFixed(1)}%`);
    
    return { missingTemplates, existingTemplates, totalProducts: productNames.size };
    
  } catch (error) {
    console.error('Error analyzing templates:', error.message);
    return null;
  }
}

// Run the analysis
analyzeMissingTemplates().then(result => {
  if (result) {
    console.log('\n=== ANALYSIS COMPLETE ===');
    process.exit(0);
  } else {
    console.log('\n=== ANALYSIS FAILED ===');
    process.exit(1);
  }
}); 