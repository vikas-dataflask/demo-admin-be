const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api/engineering-designs';

async function testDIALUXFix() {
  try {
    console.log('🧪 Testing DIALUX fix - should not save waterDemandData...');
    
    const testPayload = {
      discipline: '68886b0d58efabd4ef499874',
      subCategory: '68886b0d58efabd4ef499879',
      calculation: '68886c452e18491568a747d5', // DIALUX
      location: '68861873a268c23790397a65',
      buildingCategory: '6884a25c8f56dd2ac4b0fe2b',
      buildingType: '6884a3fa2f6bdd175a2c3cf1',
      calculationData: {
        lux_level: 500,
        uniformity: 0.7,
        area: 100,
        light_fixture: 10,
        mounting_height: 2.7,
        maintenance_factor: 0.8,
        reflectance_factor: 0.5,
        wall_zone: 'B',
        work_plane: 0.85,
        room_usage_type: 'office'
      },
      projectName: 'DIALUX Test - Office Building - New Delhi',
      description: 'Test engineering design for DIALUX calculation'
    };
    
    console.log('📤 Sending test payload:', JSON.stringify(testPayload, null, 2));
    
    const response = await axios.post(API_BASE_URL, testPayload);
    
    console.log('✅ Response received:', response.status);
    console.log('📊 Saved data:', JSON.stringify(response.data.data, null, 2));
    
    // Check if waterDemandData is NOT present
    if (response.data.data.waterDemandData) {
      console.log('❌ ERROR: waterDemandData is still being saved!');
      console.log('waterDemandData content:', response.data.data.waterDemandData);
    } else {
      console.log('✅ SUCCESS: waterDemandData is NOT being saved!');
    }
    
    // Check if only relevant data is saved
    const savedData = response.data.data;
    const expectedFields = ['discipline', 'subCategory', 'calculation', 'location', 'buildingCategory', 'buildingType', 'calculationData', 'projectName', 'description', 'status', 'submittedAt', 'lastModified', '_id', 'createdAt', 'updatedAt', '__v'];
    const unexpectedFields = Object.keys(savedData).filter(key => !expectedFields.includes(key));
    
    if (unexpectedFields.length > 0) {
      console.log('⚠️ WARNING: Unexpected fields found:', unexpectedFields);
    } else {
      console.log('✅ SUCCESS: Only expected fields are saved!');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

if (require.main === module) {
  testDIALUXFix().catch(console.error);
}

module.exports = { testDIALUXFix };
