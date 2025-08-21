const axios = require('axios');

// Test data that matches what the frontend sends
const testData = {
  // Basic selections
  discipline: "507f1f77bcf86cd799439011", // Example ObjectId
  subCategory: "507f1f77bcf86cd799439012",
  calculation: "507f1f77bcf86cd799439013",
  location: "507f1f77bcf86cd799439014",
  buildingCategory: "507f1f77bcf86cd799439015",
  buildingType: "507f1f77bcf86cd799439016",
  
  // Section 1: Global calculation parameters
  calculationData: {
    projectName: "Test Project",
    description: "Test Description",
    globalParam1: "value1",
    globalParam2: "value2"
  },
  
  // Section 2: All calculation-specific factor data
  // Room-based calculations
  factorRoomData: {
    "factor1": {
      "room1": 100,
      "room2": 200
    },
    "factor2": {
      "room1": "typeA",
      "room2": "typeB"
    }
  },
  
  // Panel-based calculations
  panelData: {
    "MainPanel": {
      "voltage": 415,
      "current": 100,
      "powerFactor": 0.9
    },
    "SubPanel": {
      "voltage": 230,
      "current": 50,
      "powerFactor": 0.85
    }
  },
  
  // Pipe-based calculations
  pipeData: {
    "100mm": {
      "length": 50,
      "material": "PVC",
      "fittings": 10
    },
    "150mm": {
      "length": 75,
      "material": "HDPE",
      "fittings": 15
    }
  },
  
  // Product-based calculations
  productData: {
    "Room1": [
      {
        productId: "prod1",
        quantity: 5,
        productName: "Switch 13A"
      },
      {
        productId: "prod2",
        quantity: 3,
        productName: "Socket 13A"
      }
    ],
    "Room2": [
      {
        productId: "prod3",
        quantity: 2,
        productName: "Light Fixture"
      }
    ]
  },
  
  // Condenser-based calculations
  condenserData: {
    "Segment1": {
      "flowRate": 100,
      "pressure": 2.5,
      "temperature": 35
    },
    "Segment2": {
      "flowRate": 150,
      "pressure": 3.0,
      "temperature": 40
    }
  },
  
  // Chiller-based calculations
  chillerData: {
    "Chiller1": {
      "capacity": 500,
      "efficiency": 0.85,
      "power": 100
    },
    "Chiller2": {
      "capacity": 750,
      "efficiency": 0.88,
      "power": 150
    }
  },
  
  // Water demand calculations
  waterDemandData: {
    occupancy: [
      {
        type: "Office",
        count: 50,
        lpcd: 45,
        totalDemand: 2250
      },
      {
        type: "Kitchen",
        count: 10,
        lpcd: 60,
        totalDemand: 600
      }
    ],
    carpetArea: 1000,
    gardeningArea: 200,
    coolingTowerMakeup: 500,
    specialFactors: [
      {
        name: "Swimming Pool",
        usage: 1000
      }
    ]
  },
  
  // Water supply calculations
  waterSupplyData: {
    "Room1": {
      "wc": 2,
      "wb": 3,
      "urinal": 1,
      "shower": 1,
      "tap": 2,
      "kitchen_sink": 1
    },
    "Room2": {
      "wc": 1,
      "wb": 2,
      "urinal": 0,
      "shower": 0,
      "tap": 1,
      "kitchen_sink": 0
    }
  },
  
  // Drainage calculations
  drainageData: {
    "Room1": {
      "wc": 2,
      "wb": 3,
      "urinal": 1,
      "shower": 1,
      "kitchen_sink": 1,
      "floor_trap": 2,
      "gully_trap": 1
    },
    "Room2": {
      "wc": 1,
      "wb": 2,
      "urinal": 0,
      "shower": 0,
      "kitchen_sink": 0,
      "floor_trap": 1,
      "gully_trap": 0
    }
  },
  
  // Head loss calculations
  headLossData: {
    "100mm": {
      "pipeMaterial": "PVC",
      "horizontalLength": 50,
      "verticalLength": 10,
      "SE90": 5,
      "SE45": 3,
      "WE90": 2,
      "GV": 1,
      "BFV": 1,
      "NRV": 1,
      "GLV": 1,
      "ballValve": 2
    },
    "150mm": {
      "pipeMaterial": "HDPE",
      "horizontalLength": 75,
      "verticalLength": 15,
      "SE90": 8,
      "SE45": 4,
      "WE90": 3,
      "GV": 2,
      "BFV": 1,
      "NRV": 1,
      "GLV": 1,
      "ballValve": 3
    }
  },
  
  // System type
  systemType: "Hydrant System",
  
  // Generated metadata
  projectName: "Test Engineering Design - Office Building - Test City",
  description: "Engineering design for Test Calculation calculation on Office Building building in Test City, Test State"
};

async function testEngineeringDesignEndpoint() {
  try {
    console.log('🧪 Testing Engineering Design Endpoint...\n');
    
    // Test 1: Test endpoint to validate data structure
    console.log('1️⃣ Testing /test endpoint...');
    try {
      const testResponse = await axios.post('http://localhost:5000/api/engineering-designs/test', testData);
      console.log('✅ Test endpoint working');
      console.log('📊 Data validation:', JSON.stringify(testResponse.data.validation, null, 2));
    } catch (error) {
      console.log('❌ Test endpoint failed:', error.response?.data?.error || error.message);
    }
    
    console.log('\n2️⃣ Testing /migrate endpoint...');
    try {
      const migrateResponse = await axios.post('http://localhost:5000/api/engineering-designs/migrate');
      console.log('✅ Migration endpoint working');
      console.log('📊 Migration result:', migrateResponse.data.message);
    } catch (error) {
      console.log('❌ Migration endpoint failed:', error.response?.data?.error || error.message);
    }
    
    console.log('\n3️⃣ Testing main POST endpoint...');
    try {
      const createResponse = await axios.post('http://localhost:5000/api/engineering-designs', testData);
      console.log('✅ Create endpoint working');
      console.log('📊 Created design ID:', createResponse.data.data._id);
      console.log('📊 Project name:', createResponse.data.data.projectName);
      
      // Test 4: Verify the data was saved correctly
      console.log('\n4️⃣ Verifying saved data...');
      const getResponse = await axios.get(`http://localhost:5000/api/engineering-designs/${createResponse.data.data._id}`);
      const savedDesign = getResponse.data.data;
      
      console.log('✅ Data retrieved successfully');
      console.log('📊 Calculation summary:', JSON.stringify(savedDesign.calculationSummary, null, 2));
      
      // Verify Section 2 data was saved
      const section2Data = {
        factorRoomData: savedDesign.factorRoomData,
        panelData: savedDesign.panelData,
        pipeData: savedDesign.pipeData,
        productData: savedDesign.productData,
        condenserData: savedDesign.condenserData,
        chillerData: savedDesign.chillerData,
        waterDemandData: savedDesign.waterDemandData,
        waterSupplyData: savedDesign.waterSupplyData,
        drainageData: savedDesign.drainageData,
        headLossData: savedDesign.headLossData,
        systemType: savedDesign.systemType
      };
      
      console.log('📊 Section 2 data saved:', JSON.stringify(section2Data, null, 2));
      
      // Test 5: Clean up - delete the test design
      console.log('\n5️⃣ Cleaning up test data...');
      await axios.delete(`http://localhost:5000/api/engineering-designs/${savedDesign._id}`);
      console.log('✅ Test design deleted');
      
    } catch (error) {
      console.log('❌ Create endpoint failed:', error.response?.data?.error || error.message);
    }
    
    console.log('\n🎉 Testing completed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testEngineeringDesignEndpoint();
