const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api/engineering-designs';

// Test data for different calculation types
const testCases = [
  {
    name: 'DIALUX (Room-based)',
    calculationName: 'DIALUX',
    testData: {
      discipline: 'test-discipline-id',
      subCategory: 'test-subcategory-id',
      calculation: 'test-calculation-id',
      location: 'test-location-id',
      buildingCategory: 'test-building-category-id',
      buildingType: 'test-building-type-id',
      calculationData: new Map([['lux_level', 500]]),
      factorRoomData: new Map([['room1', new Map([['lux_level', 500]])]]),
      panelData: new Map(), // Should be stripped (irrelevant for DIALUX)
      pipeData: new Map(), // Should be stripped (irrelevant for DIALUX)
      productData: new Map(), // Should be stripped (irrelevant for DIALUX)
      condenserData: new Map(), // Should be stripped (irrelevant for DIALUX)
      chillerData: new Map(), // Should be stripped (irrelevant for DIALUX)
      waterDemandData: {}, // Should be stripped (irrelevant for DIALUX)
      waterSupplyData: new Map(), // Should be stripped (irrelevant for DIALUX)
      drainageData: new Map(), // Should be stripped (irrelevant for DIALUX)
      headLossData: new Map(), // Should be stripped (irrelevant for DIALUX)
      systemType: '', // Should be stripped (irrelevant for DIALUX)
      projectName: 'Test DIALUX Project',
      description: 'Test DIALUX calculation'
    }
  },
  {
    name: 'BREAKER SIZING (Panel-based)',
    calculationName: 'BREAKER SIZING',
    testData: {
      discipline: 'test-discipline-id',
      subCategory: 'test-subcategory-id',
      calculation: 'test-calculation-id',
      location: 'test-location-id',
      buildingCategory: 'test-building-category-id',
      buildingType: 'test-building-type-id',
      calculationData: new Map([['voltage', 230]]),
      factorRoomData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      panelData: new Map([['panel1', new Map([['current', 100]])]]),
      pipeData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      productData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      condenserData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      chillerData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      waterDemandData: {}, // Should be stripped (irrelevant for BREAKER SIZING)
      waterSupplyData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      drainageData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      headLossData: new Map(), // Should be stripped (irrelevant for BREAKER SIZING)
      systemType: '', // Should be stripped (irrelevant for BREAKER SIZING)
      projectName: 'Test Breaker Sizing Project',
      description: 'Test breaker sizing calculation'
    }
  },
  {
    name: 'WATER DEMAND (Water demand-based)',
    calculationName: 'WATER DEMAND',
    testData: {
      discipline: 'test-discipline-id',
      subCategory: 'test-subcategory-id',
      calculation: 'test-calculation-id',
      location: 'test-location-id',
      buildingCategory: 'test-building-category-id',
      buildingType: 'test-building-type-id',
      calculationData: new Map([['multiplier', 1.2]]),
      factorRoomData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      panelData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      pipeData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      productData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      condenserData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      chillerData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      waterDemandData: {
        occupancy: [{ type: 'Office', count: 50, lpcd: 45, totalDemand: 2250 }],
        carpetArea: 1000,
        gardeningArea: 200,
        coolingTowerMakeup: 100,
        specialFactors: [{ name: 'Laundry', usage: 500 }]
      },
      waterSupplyData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      drainageData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      headLossData: new Map(), // Should be stripped (irrelevant for WATER DEMAND)
      systemType: '', // Should be stripped (irrelevant for WATER DEMAND)
      projectName: 'Test Water Demand Project',
      description: 'Test water demand calculation'
    }
  },
  {
    name: 'Empty Data Test',
    calculationName: 'DIALUX',
    testData: {
      discipline: 'test-discipline-id',
      subCategory: 'test-subcategory-id',
      calculation: 'test-calculation-id',
      location: 'test-location-id',
      buildingCategory: 'test-building-category-id',
      buildingType: 'test-building-type-id',
      calculationData: new Map(), // Should be stripped (empty)
      factorRoomData: new Map(), // Should be stripped (empty)
      panelData: new Map(), // Should be stripped (irrelevant + empty)
      pipeData: new Map(), // Should be stripped (irrelevant + empty)
      productData: new Map(), // Should be stripped (irrelevant + empty)
      condenserData: new Map(), // Should be stripped (irrelevant + empty)
      chillerData: new Map(), // Should be stripped (irrelevant + empty)
      waterDemandData: {}, // Should be stripped (irrelevant + empty)
      waterSupplyData: new Map(), // Should be stripped (irrelevant + empty)
      drainageData: new Map(), // Should be stripped (irrelevant + empty)
      headLossData: new Map(), // Should be stripped (irrelevant + empty)
      systemType: '', // Should be stripped (irrelevant + empty)
      projectName: 'Test Empty Project',
      description: 'Test with empty data'
    }
  }
];

// Helper function to convert Map objects to plain objects for JSON serialization
const convertMapsToObjects = (data) => {
  if (data instanceof Map) {
    const obj = {};
    for (const [key, value] of data) {
      obj[key] = convertMapsToObjects(value);
    }
    return obj;
  } else if (Array.isArray(data)) {
    return data.map(item => convertMapsToObjects(item));
  } else if (data && typeof data === 'object') {
    const obj = {};
    for (const [key, value] of Object.entries(data)) {
      obj[key] = convertMapsToObjects(value);
    }
    return obj;
  }
  return data;
};

// Helper function to convert plain objects back to Map objects
const convertObjectsToMaps = (data) => {
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    // Check if this looks like a Map (has string keys that look like Map keys)
    const keys = Object.keys(data);
    if (keys.length > 0 && keys.every(key => typeof key === 'string')) {
      const map = new Map();
      for (const [key, value] of Object.entries(data)) {
        map.set(key, convertObjectsToMaps(value));
      }
      return map;
    }
  }
  return data;
};

async function testDynamicSectionStripping() {
  console.log('🧪 Testing Dynamic Section Stripping\n');
  console.log('=' .repeat(60));
  
  for (const testCase of testCases) {
    console.log(`\n📋 Test Case: ${testCase.name}`);
    console.log(`🎯 Calculation Type: ${testCase.calculationName}`);
    console.log('-'.repeat(40));
    
    try {
      // Convert Maps to objects for JSON serialization
      const serializableData = convertMapsToObjects(testCase.testData);
      
      // Send test request
      const response = await axios.post(`${API_BASE_URL}/test-stripping`, {
        calculationName: testCase.calculationName,
        testData: serializableData
      });
      
      if (response.data.success) {
        console.log('✅ Test completed successfully');
        console.log(`📥 Original data sections: ${Object.keys(serializableData).length}`);
        console.log(`🧹 Cleaned data sections: ${Object.keys(response.data.cleanedData).length}`);
        
        // Show what was stripped
        const originalKeys = new Set(Object.keys(serializableData));
        const cleanedKeys = new Set(Object.keys(response.data.cleanedData));
        const strippedKeys = [...originalKeys].filter(key => !cleanedKeys.has(key));
        
        if (strippedKeys.length > 0) {
          console.log(`🗑️ Stripped sections: ${strippedKeys.join(', ')}`);
        } else {
          console.log('✅ No sections were stripped');
        }
        
        // Show what was kept
        console.log(`💾 Kept sections: ${Object.keys(response.data.cleanedData).join(', ')}`);
        
      } else {
        console.log('❌ Test failed:', response.data.error);
      }
      
    } catch (error) {
      console.log('❌ Test error:', error.message);
      if (error.response) {
        console.log('Response data:', error.response.data);
      }
    }
    
    console.log('-'.repeat(40));
  }
  
  console.log('\n🎉 All tests completed!');
}

// Run the tests
if (require.main === module) {
  testDynamicSectionStripping().catch(console.error);
}

module.exports = { testDynamicSectionStripping, testCases };
