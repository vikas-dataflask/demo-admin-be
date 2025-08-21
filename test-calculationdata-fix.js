const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api/engineering-designs';

async function testCalculationDataFix() {
  try {
    console.log('🧪 Testing calculationData fix - should now save DIALUX parameters...');
    
    const testPayload = {
      discipline: '68886b0d58efabd4ef499874',
      subCategory: '68886b0d58efabd4ef499879',
      calculation: '68886c452e18491568a747d5', // DIALUX
      location: '68861873a268c23790397a6b',
      buildingCategory: '6884a25c8f56dd2ac4b0fe2b',
      buildingType: '6884a3fa2f6bdd175a2c3cf1',
      calculationData: {
        lux_level: 500,
        uniformity: 0.7,
        area: 0,  // This should NOT be treated as empty!
        light_fixture: 0,  // This should NOT be treated as empty!
        mounting_height: 2.7,
        maintenance_factor: 0.8,
        reflectance_factor: 0.5,
        wall_zone: 'B',
        work_plane: 0.85,
        room_usage_type: 'office'
      },
      projectName: 'DIALUX Test - Office Building - Chandigarh',
      description: 'Test engineering design for DIALUX calculation'
    };
    
    console.log('📤 Sending test payload with calculationData:', JSON.stringify(testPayload.calculationData, null, 2));
    
    const response = await axios.post(API_BASE_URL, testPayload);
    
    console.log('✅ Response received:', response.status);
    console.log('📊 Saved data:', JSON.stringify(response.data.data, null, 2));
    
    // Check if calculationData is present
    if (response.data.data.calculationData) {
      console.log('✅ SUCCESS: calculationData is now being saved!');
      console.log('calculationData content:', response.data.data.calculationData);
      
      // Check if all DIALUX parameters are preserved
      const calcData = response.data.data.calculationData;
      const expectedFields = ['lux_level', 'uniformity', 'area', 'light_fixture', 'mounting_height', 'maintenance_factor', 'reflectance_factor', 'wall_zone', 'work_plane', 'room_usage_type'];
      const missingFields = expectedFields.filter(field => !(field in calcData));
      
      if (missingFields.length === 0) {
        console.log('✅ SUCCESS: All DIALUX parameters are preserved!');
      } else {
        console.log('⚠️ WARNING: Some fields are missing:', missingFields);
      }
      
      // Check if 0 values are preserved
      if (calcData.area === 0 && calcData.light_fixture === 0) {
        console.log('✅ SUCCESS: 0 values are properly preserved!');
      } else {
        console.log('❌ ERROR: 0 values are not being preserved!');
        console.log('area:', calcData.area, 'light_fixture:', calcData.light_fixture);
      }
      
    } else {
      console.log('❌ ERROR: calculationData is still not being saved!');
    }
    
    // Check if no irrelevant sections are saved
    const savedData = response.data.data;
    const irrelevantFields = ['factorRoomData', 'panelData', 'pipeData', 'productData', 'condenserData', 'chillerData', 'waterDemandData', 'waterSupplyData', 'drainageData', 'headLossData'];
    const unexpectedFields = irrelevantFields.filter(field => savedData[field]);
    
    if (unexpectedFields.length > 0) {
      console.log('⚠️ WARNING: Unexpected fields found:', unexpectedFields);
    } else {
      console.log('✅ SUCCESS: No irrelevant sections are saved!');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

if (require.main === module) {
  testCalculationDataFix().catch(console.error);
}

module.exports = { testCalculationDataFix };
