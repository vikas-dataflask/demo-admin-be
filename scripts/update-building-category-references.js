const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Room = require('../models/Room');
const Floor = require('../models/Floor');
const BuildingType = require('../models/BuildingType');

async function updateBuildingCategoryReferences() {
  try {
    console.log('🔄 Starting building category reference update...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Update Floors
    console.log('\n📂 Updating Floors...');
    const floors = await Floor.find({ buildingCategory: { $exists: false } });
    console.log(`Found ${floors.length} floors without buildingCategory`);

    let floorsUpdated = 0;
    for (const floor of floors) {
      try {
        const buildingType = await BuildingType.findById(floor.building_type_id);
        if (buildingType && buildingType.category_id) {
          await Floor.findByIdAndUpdate(floor._id, {
            buildingCategory: buildingType.category_id
          });
          floorsUpdated++;
          console.log(`✅ Updated floor: ${floor.floor_name} (ID: ${floor._id})`);
        } else {
          console.log(`⚠️ No building type or category found for floor: ${floor.floor_name} (ID: ${floor._id})`);
        }
      } catch (error) {
        console.log(`❌ Error updating floor ${floor._id}:`, error.message);
      }
    }
    console.log(`✅ Updated ${floorsUpdated} floors`);

    // Update Rooms
    console.log('\n🏠 Updating Rooms...');
    const rooms = await Room.find({ buildingCategory: { $exists: false } });
    console.log(`Found ${rooms.length} rooms without buildingCategory`);

    let roomsUpdated = 0;
    for (const room of rooms) {
      try {
        const buildingType = await BuildingType.findById(room.building_type_id);
        if (buildingType && buildingType.category_id) {
          await Room.findByIdAndUpdate(room._id, {
            buildingCategory: buildingType.category_id
          });
          roomsUpdated++;
          console.log(`✅ Updated room: ${room.name} (ID: ${room._id})`);
        } else {
          console.log(`⚠️ No building type or category found for room: ${room.name} (ID: ${room._id})`);
        }
      } catch (error) {
        console.log(`❌ Error updating room ${room._id}:`, error.message);
      }
    }
    console.log(`✅ Updated ${roomsUpdated} rooms`);

    // Summary
    console.log('\n📊 Summary:');
    console.log(`Floors updated: ${floorsUpdated}`);
    console.log(`Rooms updated: ${roomsUpdated}`);
    console.log(`Total records updated: ${floorsUpdated + roomsUpdated}`);

    // Verify the updates
    console.log('\n🔍 Verification:');
    const floorsWithoutCategory = await Floor.find({ buildingCategory: { $exists: false } });
    const roomsWithoutCategory = await Room.find({ buildingCategory: { $exists: false } });
    
    console.log(`Floors still without buildingCategory: ${floorsWithoutCategory.length}`);
    console.log(`Rooms still without buildingCategory: ${roomsWithoutCategory.length}`);

    if (floorsWithoutCategory.length === 0 && roomsWithoutCategory.length === 0) {
      console.log('🎉 All records have been successfully updated!');
    } else {
      console.log('⚠️ Some records still need manual attention');
    }

  } catch (error) {
    console.error('❌ Error during migration:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the migration
updateBuildingCategoryReferences(); 