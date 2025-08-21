const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api/engineering-designs';

async function testCleanup() {
  try {
    console.log('🧹 Testing cleanup of empty sections...');
    
    // Call the cleanup endpoint
    const response = await axios.post(`${API_BASE_URL}/cleanup-empty-sections`);
    
    if (response.data.success) {
      console.log('✅ Cleanup completed successfully!');
      console.log('📊 Results:');
      console.log(`   Total designs processed: ${response.data.totalDesigns}`);
      console.log(`   Designs cleaned: ${response.data.cleanedCount}`);
      console.log(`   Total sections removed: ${response.data.totalSectionsRemoved}`);
      console.log(`   Message: ${response.data.message}`);
    } else {
      console.log('❌ Cleanup failed:', response.data.error);
    }
    
  } catch (error) {
    console.log('❌ Error during cleanup test:', error.message);
    if (error.response) {
      console.log('Response data:', error.response.data);
    }
  }
}

// Run the test
if (require.main === module) {
  testCleanup().catch(console.error);
}

module.exports = { testCleanup };
