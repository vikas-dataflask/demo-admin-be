const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

// Test the complete data flow
const testClientDataFlow = async () => {
  console.log('🧪 Testing Complete Client Data Flow...\n');

  try {
    // 1. Get comparison data
    console.log('📊 1. Fetching comparison data...');
    const comparisonResponse = await axios.get(`${BASE_URL}/products/comparison-data`);
    const comparisonData = comparisonResponse.data;
    
    console.log(`   ✅ Success: ${comparisonData.success}`);
    console.log(`   ✅ Products: ${comparisonData.data?.products?.length || 0}`);
    console.log(`   ✅ Services: ${comparisonData.data?.services?.length || 0}`);
    console.log(`   ✅ SubServices: ${comparisonData.data?.subServices?.length || 0}`);

    // 2. Test Electrical → LIGHTING flow
    console.log('\n📊 2. Testing Electrical → LIGHTING flow...');
    const electricalLightingProducts = comparisonData.data?.products?.filter(p => 
      p.service === 'Electrical' && p.subService === 'LIGHTING'
    ) || [];
    
    console.log(`   ✅ Electrical → LIGHTING products: ${electricalLightingProducts.length}`);
    
    if (electricalLightingProducts.length > 0) {
      console.log('   📋 Sample products:');
      electricalLightingProducts.slice(0, 3).forEach((product, index) => {
        console.log(`      ${index + 1}. ${product.typesOfFixtures} (${product.brand}) - ${product.capacity}`);
      });
    }

    // 3. Test filter hierarchy
    console.log('\n📊 3. Testing filter hierarchy...');
    
    // Get unique services
    const services = [...new Set(comparisonData.data?.products?.map(p => p.service).filter(Boolean))];
    console.log(`   ✅ Available services: ${services.join(', ')}`);
    
    // Get subservices for Electrical
    const electricalSubServices = [...new Set(
      comparisonData.data?.products
        ?.filter(p => p.service === 'Electrical')
        ?.map(p => p.subService)
        ?.filter(Boolean)
    )];
    console.log(`   ✅ Electrical subservices: ${electricalSubServices.join(', ')}`);
    
    // Get product types for Electrical → LIGHTING
    const lightingProductTypes = [...new Set(
      comparisonData.data?.products
        ?.filter(p => p.service === 'Electrical' && p.subService === 'LIGHTING')
        ?.map(p => p.typesOfFixtures)
        ?.filter(Boolean)
    )];
    console.log(`   ✅ Electrical → LIGHTING product types: ${lightingProductTypes.join(', ')}`);
    
    // Get capacities for a specific product
    if (lightingProductTypes.length > 0) {
      const sampleProduct = lightingProductTypes[0];
      const productCapacities = [...new Set(
        comparisonData.data?.products
          ?.filter(p => p.service === 'Electrical' && p.subService === 'LIGHTING' && p.typesOfFixtures === sampleProduct)
          ?.map(p => p.capacity)
          ?.filter(Boolean)
      )];
      console.log(`   ✅ Capacities for ${sampleProduct}: ${productCapacities.join(', ')}`);
      
      // Get brands for a specific product and capacity
      if (productCapacities.length > 0) {
        const sampleCapacity = productCapacities[0];
        const productBrands = [...new Set(
          comparisonData.data?.products
            ?.filter(p => 
              p.service === 'Electrical' && 
              p.subService === 'LIGHTING' && 
              p.typesOfFixtures === sampleProduct &&
              p.capacity === sampleCapacity
            )
            ?.map(p => p.brand)
            ?.filter(Boolean)
        )];
        console.log(`   ✅ Brands for ${sampleProduct} (${sampleCapacity}): ${productBrands.join(', ')}`);
      }
    }

    // 4. Test data transformation simulation
    console.log('\n📊 4. Testing data transformation simulation...');
    
    // Simulate the client panel transformation
    const transformedProducts = comparisonData.data?.products?.map(product => ({
      id: product.id,
      service: product.service,
      subService: product.subService,
      brand: product.brand,
      price: product.price,
      typesOfFixtures: product.typesOfFixtures,
      capacity: product.capacity,
      modelNumber: product.modelNumber,
      voltage: product.voltage,
      wattage: product.wattage,
      lampType: product.lampType,
      ipRatingAFO: product.ipRatingAFO,
      ipRatingMOS: product.ipRatingMOS,
      ikRating: product.ikRating,
      cri: product.cri,
      button: 'View Details'
    })) || [];
    
    console.log(`   ✅ Transformed products: ${transformedProducts.length}`);
    
    // Test filtering with case-insensitive matching
    const testService = 'Electrical';
    const testSubService = 'LIGHTING';
    
    const filteredProducts = transformedProducts.filter(product => {
      const matchesService = product.service?.toLowerCase() === testService.toLowerCase();
      const matchesSubService = product.subService?.toLowerCase() === testSubService.toLowerCase();
      return matchesService && matchesSubService;
    });
    
    console.log(`   ✅ Case-insensitive filtering (${testService} → ${testSubService}): ${filteredProducts.length} products`);

    // 5. Summary
    console.log('\n📊 5. Summary:');
    console.log(`   ✅ Total products available: ${comparisonData.data?.products?.length || 0}`);
    console.log(`   ✅ Electrical → LIGHTING products: ${electricalLightingProducts.length}`);
    console.log(`   ✅ Data transformation working: ${transformedProducts.length === comparisonData.data?.products?.length}`);
    console.log(`   ✅ Case-insensitive filtering working: ${filteredProducts.length === electricalLightingProducts.length}`);
    
    if (electricalLightingProducts.length > 0) {
      console.log('\n✅ SUCCESS: Electrical → LIGHTING products are available and properly structured!');
      console.log('   The client panel should now display these products correctly.');
    } else {
      console.log('\n❌ ISSUE: No Electrical → LIGHTING products found');
      console.log('   Check the database for product specifications with Electrical discipline and LIGHTING subcategory.');
    }

  } catch (error) {
    console.error('❌ Error testing client data flow:', error.message);
    if (error.response) {
      console.error('   Response status:', error.response.status);
      console.error('   Response data:', error.response.data);
    }
  }
};

// Run the test
testClientDataFlow(); 