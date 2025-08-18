const axios = require('axios');

async function checkImageUrls() {
  try {
    console.log('🔍 Checking comparison-data API response...');
    
    const response = await axios.get('http://localhost:3001/api/products/comparison-data');
    const data = response.data;
    
    if (data.success && data.data && data.data.products) {
      const products = data.data.products;
      console.log(`📊 Total products returned: ${products.length}`);
      
      // Check for products with imageUrl
      const productsWithImageUrl = products.filter(p => p.imageUrl);
      console.log(`🖼️ Products with imageUrl: ${productsWithImageUrl.length}`);
      
      // Check for products with brandLogo
      const productsWithBrandLogo = products.filter(p => p.brandLogo);
      console.log(`🏷️ Products with brandLogo: ${productsWithBrandLogo.length}`);
      
      if (productsWithImageUrl.length > 0) {
        console.log('\n📋 Sample products with imageUrl:');
        productsWithImageUrl.slice(0, 3).forEach((product, index) => {
          console.log(`${index + 1}. Product: ${product.typesOfFixtures}`);
          console.log(`   Brand: ${product.brand}`);
          console.log(`   Image URL: ${product.imageUrl}`);
          console.log(`   Brand Logo: ${product.brandLogo}`);
          console.log('');
        });
      } else {
        console.log('\n❌ No products with imageUrl found');
        console.log('💡 This means no product images have been uploaded yet');
      }
      
      if (productsWithBrandLogo.length > 0) {
        console.log('\n📋 Sample products with brandLogo:');
        productsWithBrandLogo.slice(0, 3).forEach((product, index) => {
          console.log(`${index + 1}. Product: ${product.typesOfFixtures}`);
          console.log(`   Brand: ${product.brand}`);
          console.log(`   Brand Logo: ${product.brandLogo}`);
          console.log('');
        });
      }
      
      // Show sample product structure
      if (products.length > 0) {
        console.log('\n📋 Sample product structure:');
        const sampleProduct = products[0];
        console.log('Keys:', Object.keys(sampleProduct));
        console.log('Sample product:', {
          id: sampleProduct.id,
          typesOfFixtures: sampleProduct.typesOfFixtures,
          brand: sampleProduct.brand,
          imageUrl: sampleProduct.imageUrl,
          brandLogo: sampleProduct.brandLogo,
          hasImageUrl: !!sampleProduct.imageUrl,
          hasBrandLogo: !!sampleProduct.brandLogo
        });
      }
      
    } else {
      console.log('❌ Invalid response structure');
      console.log('Response:', data);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

checkImageUrls(); 