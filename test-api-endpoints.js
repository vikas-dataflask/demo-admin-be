const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

// Test API endpoints
const testApiEndpoints = async () => {
  console.log('🧪 Testing API Endpoints for Client Panel...\n');

  try {
    // 1. Test comparison-data endpoint
    console.log('📊 1. Testing /products/comparison-data:');
    const comparisonResponse = await axios.get(`${BASE_URL}/products/comparison-data`);
    console.log(`   Status: ${comparisonResponse.status}`);
    console.log(`   Success: ${comparisonResponse.data.success}`);
    console.log(`   Products count: ${comparisonResponse.data.data?.products?.length || 0}`);
    console.log(`   Services count: ${comparisonResponse.data.data?.services?.length || 0}`);
    console.log(`   SubServices count: ${comparisonResponse.data.data?.subServices?.length || 0}`);
    console.log(`   Brands count: ${comparisonResponse.data.data?.brands?.length || 0}`);

    // 2. Test engineering-disciplines/comparison/list
    console.log('\n📊 2. Testing /engineering-disciplines/comparison/list:');
    const disciplinesResponse = await axios.get(`${BASE_URL}/engineering-disciplines/comparison/list`);
    console.log(`   Status: ${disciplinesResponse.status}`);
    console.log(`   Success: ${disciplinesResponse.data.success}`);
    console.log(`   Disciplines count: ${disciplinesResponse.data.data?.length || 0}`);
    if (disciplinesResponse.data.data?.length > 0) {
      console.log(`   Sample disciplines: ${disciplinesResponse.data.data.slice(0, 3).map(d => d.name).join(', ')}`);
    }

    // 3. Test engineering-subcategories/comparison/list
    console.log('\n📊 3. Testing /engineering-subcategories/comparison/list:');
    const subCategoriesResponse = await axios.get(`${BASE_URL}/engineering-subcategories/comparison/list`);
    console.log(`   Status: ${subCategoriesResponse.status}`);
    console.log(`   Success: ${subCategoriesResponse.data.success}`);
    console.log(`   SubCategories count: ${subCategoriesResponse.data.data?.length || 0}`);
    if (subCategoriesResponse.data.data?.length > 0) {
      console.log(`   Sample subcategories: ${subCategoriesResponse.data.data.slice(0, 3).map(sc => sc.name).join(', ')}`);
      console.log(`   Sample with discipline: ${subCategoriesResponse.data.data.slice(0, 3).map(sc => `${sc.name} (${sc.discipline_id?.name || 'MISSING'})`).join(', ')}`);
    }

    // 4. Test manufacturers/comparison/list
    console.log('\n📊 4. Testing /manufacturers/comparison/list:');
    const manufacturersResponse = await axios.get(`${BASE_URL}/manufacturers/comparison/list`);
    console.log(`   Status: ${manufacturersResponse.status}`);
    console.log(`   Success: ${manufacturersResponse.data.success}`);
    console.log(`   Manufacturers count: ${manufacturersResponse.data.data?.length || 0}`);
    if (manufacturersResponse.data.data?.length > 0) {
      console.log(`   Sample manufacturers: ${manufacturersResponse.data.data.slice(0, 3).map(m => m.name).join(', ')}`);
    }

    // 5. Test locations endpoint
    console.log('\n📊 5. Testing /locations:');
    const locationsResponse = await axios.get(`${BASE_URL}/locations`);
    console.log(`   Status: ${locationsResponse.status}`);
    console.log(`   Success: ${locationsResponse.data.success}`);
    console.log(`   Locations count: ${locationsResponse.data.data?.length || 0}`);

    // 6. Test specific Electrical → Lighting filter
    console.log('\n📊 6. Testing Electrical → Lighting filter:');
    const electricalProducts = comparisonResponse.data.data?.products?.filter(p => 
      p.service === 'Electrical' && p.subService === 'LIGHTING'
    ) || [];
    console.log(`   Electrical → LIGHTING products: ${electricalProducts.length}`);
    if (electricalProducts.length > 0) {
      console.log(`   Sample products: ${electricalProducts.slice(0, 3).map(p => p.typesOfFixtures).join(', ')}`);
    }

    // 7. Summary
    console.log('\n📊 7. Summary:');
    console.log(`   ✅ All endpoints responding`);
    console.log(`   ✅ Comparison data: ${comparisonResponse.data.data?.products?.length || 0} products`);
    console.log(`   ✅ Disciplines: ${disciplinesResponse.data.data?.length || 0} available`);
    console.log(`   ✅ SubCategories: ${subCategoriesResponse.data.data?.length || 0} available`);
    console.log(`   ✅ Manufacturers: ${manufacturersResponse.data.data?.length || 0} available`);
    console.log(`   ✅ Electrical → LIGHTING: ${electricalProducts.length} products`);

    if (electricalProducts.length === 0) {
      console.log('\n❌ ISSUE: No Electrical → LIGHTING products found in comparison data');
      console.log('   This explains why the client panel shows "No products found"');
    } else {
      console.log('\n✅ Electrical → LIGHTING products are available');
      console.log('   The issue might be in the client panel data transformation');
    }

  } catch (error) {
    console.error('❌ Error testing API endpoints:', error.message);
    if (error.response) {
      console.error('   Response status:', error.response.status);
      console.error('   Response data:', error.response.data);
    }
  }
};

// Run the test
testApiEndpoints(); 