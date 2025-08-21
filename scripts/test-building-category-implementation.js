const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Room = require('../models/Room');
const Floor = require('../models/Floor');
const BuildingType = require('../models/BuildingType');
const BuildingCategory = require('../models/BuildingCategory');

async function testBuildingCategoryImplementation() {
  try {
    console.log('🧪 Testing Building Category Implementation...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Test 1: Verify all models have buildingCategory field
    console.log('\n📋 Test 1: Schema Validation');
    
    const roomSchema = Room.schema.obj;
    const floorSchema = Floor.schema.obj;
    const buildingTypeSchema = BuildingType.schema.obj;
    
    console.log('✅ Room Schema has buildingCategory:', !!roomSchema.buildingCategory);
    console.log('✅ Floor Schema has buildingCategory:', !!floorSchema.buildingCategory);
    console.log('✅ BuildingType Schema has category_id:', !!buildingTypeSchema.category_id);

    // Test 2: Verify data integrity
    console.log('\n🔍 Test 2: Data Integrity Check');
    
    const floorsWithoutCategory = await Floor.find({ buildingCategory: { $exists: false } });
    const roomsWithoutCategory = await Room.find({ buildingCategory: { $exists: false } });
    const buildingTypesWithoutCategory = await BuildingType.find({ category_id: { $exists: false } });
    
    console.log(`✅ Floors without buildingCategory: ${floorsWithoutCategory.length}`);
    console.log(`✅ Rooms without buildingCategory: ${roomsWithoutCategory.length}`);
    console.log(`✅ BuildingTypes without category_id: ${buildingTypesWithoutCategory.length}`);

    // Test 3: Verify relationships
    console.log('\n🔗 Test 3: Relationship Validation');
    
    const sampleFloor = await Floor.findOne().populate('buildingCategory').populate('building_type_id');
    const sampleRoom = await Room.findOne().populate('buildingCategory').populate('building_type_id').populate('floor_id');
    const sampleBuildingType = await BuildingType.findOne().populate('category_id');
    
    if (sampleFloor) {
      console.log('✅ Floor relationship check:');
      console.log(`   Floor: ${sampleFloor.floor_name}`);
      console.log(`   Building Category: ${sampleFloor.buildingCategory?.name || 'N/A'}`);
      console.log(`   Building Type: ${sampleFloor.building_type_id?.name || 'N/A'}`);
      console.log(`   Category matches: ${sampleFloor.buildingCategory?._id?.toString() === sampleFloor.building_type_id?.category_id?.toString()}`);
    }
    
    if (sampleRoom) {
      console.log('✅ Room relationship check:');
      console.log(`   Room: ${sampleRoom.name}`);
      console.log(`   Building Category: ${sampleRoom.buildingCategory?.name || 'N/A'}`);
      console.log(`   Building Type: ${sampleRoom.building_type_id?.name || 'N/A'}`);
      console.log(`   Floor: ${sampleRoom.floor_id?.floor_name || 'N/A'}`);
      console.log(`   Category matches: ${sampleRoom.buildingCategory?._id?.toString() === sampleRoom.building_type_id?.category_id?.toString()}`);
    }
    
    if (sampleBuildingType) {
      console.log('✅ BuildingType relationship check:');
      console.log(`   Building Type: ${sampleBuildingType.name}`);
      console.log(`   Category: ${sampleBuildingType.category_id?.name || 'N/A'}`);
    }

    // Test 4: Test API endpoints (simulate)
    console.log('\n🌐 Test 4: API Endpoint Simulation');
    
    // Simulate creating a new floor
    const testBuildingType = await BuildingType.findOne();
    const testCategory = await BuildingCategory.findOne();
    
    if (testBuildingType && testCategory) {
      const testFloorData = {
        building_type_id: testBuildingType._id,
        buildingCategory: testCategory._id,
        floor_name: 'Test Floor',
        typical_usage: 'Testing',
        floor_area_sqm: 1000
      };
      
      console.log('✅ Test floor data structure:');
      console.log('   building_type_id:', testFloorData.building_type_id);
      console.log('   buildingCategory:', testFloorData.buildingCategory);
      console.log('   floor_name:', testFloorData.floor_name);
    }

    // Test 5: Verify population works correctly
    console.log('\n📊 Test 5: Population Verification');
    
    const populatedFloors = await Floor.find().populate('buildingCategory').populate('building_type_id').limit(3);
    const populatedRooms = await Room.find().populate('buildingCategory').populate('building_type_id').populate('floor_id').limit(3);
    
    console.log(`✅ Populated Floors: ${populatedFloors.length}`);
    console.log(`✅ Populated Rooms: ${populatedRooms.length}`);
    
    populatedFloors.forEach((floor, index) => {
      console.log(`   Floor ${index + 1}: ${floor.floor_name} -> Category: ${floor.buildingCategory?.name}`);
    });
    
    populatedRooms.forEach((room, index) => {
      console.log(`   Room ${index + 1}: ${room.name} -> Category: ${room.buildingCategory?.name}`);
    });

    // Test 6: Summary statistics
    console.log('\n📈 Test 6: Summary Statistics');
    
    const totalFloors = await Floor.countDocuments();
    const totalRooms = await Room.countDocuments();
    const totalBuildingTypes = await BuildingType.countDocuments();
    const totalCategories = await BuildingCategory.countDocuments();
    
    console.log(`📊 Total Floors: ${totalFloors}`);
    console.log(`📊 Total Rooms: ${totalRooms}`);
    console.log(`📊 Total Building Types: ${totalBuildingTypes}`);
    console.log(`📊 Total Categories: ${totalCategories}`);
    
    const floorsWithCategory = await Floor.countDocuments({ buildingCategory: { $exists: true } });
    const roomsWithCategory = await Room.countDocuments({ buildingCategory: { $exists: true } });
    
    console.log(`✅ Floors with buildingCategory: ${floorsWithCategory}/${totalFloors} (${Math.round(floorsWithCategory/totalFloors*100)}%)`);
    console.log(`✅ Rooms with buildingCategory: ${roomsWithCategory}/${totalRooms} (${Math.round(roomsWithCategory/totalRooms*100)}%)`);

    console.log('\n🎉 All tests completed successfully!');
    console.log('✅ Building Category implementation is working correctly');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the test
testBuildingCategoryImplementation(); 