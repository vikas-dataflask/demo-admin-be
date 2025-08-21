require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Import models
const BuildingType = require('./models/BuildingType');
const Floor = require('./models/Floor');
const Room = require('./models/Room');

async function seedFloorsRoomsFromJSON(jsonFilePath) {
  try {
    console.log('🏗️ Starting Floors and Rooms seeding from JSON...');
    
    // Check if file exists
    if (!fs.existsSync(jsonFilePath)) {
      console.error(`❌ File not found: ${jsonFilePath}`);
      process.exit(1);
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Read and parse JSON file
    const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
    console.log(`📄 Loaded JSON file: ${path.basename(jsonFilePath)}`);
    console.log(`📋 Found ${Object.keys(jsonData).length} building types in JSON`);

    let totalFloorsInserted = 0;
    let totalRoomsInserted = 0;
    let totalFloorsSkipped = 0;
    let totalRoomsSkipped = 0;

    // Process each building type in the JSON
    for (const [buildingTypeName, floorsData] of Object.entries(jsonData)) {
      console.log(`\n🏢 Processing building type: ${buildingTypeName}`);

      // Find building type in database
      const buildingType = await BuildingType.findOne({ name: buildingTypeName });
      
      if (!buildingType) {
        console.log(`⚠️ Building type not found in database: ${buildingTypeName}`);
        continue;
      }

      console.log(`✅ Found building type ID: ${buildingType._id}`);

      // Process each floor
      for (const [floorName, roomsList] of Object.entries(floorsData)) {
        console.log(`  📂 Processing floor: ${floorName}`);

        // Check if floor already exists
        let floor = await Floor.findOne({ 
          floor_name: floorName, 
          building_type_id: buildingType._id 
        });

        if (floor) {
          console.log(`    ⏭️ Floor already exists: ${floorName}`);
          totalFloorsSkipped++;
        } else {
          // Create new floor
          floor = await Floor.create({
            floor_name: floorName,
            building_type_id: buildingType._id,
            typical_usage: `Floor for ${buildingTypeName}`,
            floor_area_sqm: 0 // Default value, can be updated later
          });
          console.log(`    ➕ Created floor: ${floorName} (ID: ${floor._id})`);
          totalFloorsInserted++;
        }

        // Process each room in the floor
        for (const roomName of roomsList) {
          console.log(`      🚪 Processing room: ${roomName}`);

          // Check if room already exists
          const existingRoom = await Room.findOne({
            name: roomName,
            floor_id: floor._id,
            building_type_id: buildingType._id
          });

          if (existingRoom) {
            console.log(`        ⏭️ Room already exists: ${roomName}`);
            totalRoomsSkipped++;
          } else {
            // Create new room
            await Room.create({
              name: roomName,
              floor_id: floor._id,
              building_type_id: buildingType._id,
              typical_area_sqm: 0, // Default value
              occupancy_density: 0.1, // Default value
              ventilation_type: 'Natural', // Default value
              daylight_requirement: 'Medium' // Default value
            });
            console.log(`        ➕ Created room: ${roomName}`);
            totalRoomsInserted++;
          }
        }
      }
    }

    // Summary
    console.log('\n📊 Summary:');
    console.log(`Total floors processed: ${totalFloorsInserted + totalFloorsSkipped}`);
    console.log(`  - Newly inserted: ${totalFloorsInserted}`);
    console.log(`  - Skipped (already exist): ${totalFloorsSkipped}`);
    console.log(`Total rooms processed: ${totalRoomsInserted + totalRoomsSkipped}`);
    console.log(`  - Newly inserted: ${totalRoomsInserted}`);
    console.log(`  - Skipped (already exist): ${totalRoomsSkipped}`);

    // Verify the results
    const totalFloors = await Floor.countDocuments();
    const totalRooms = await Room.countDocuments();
    console.log(`\n📈 Database totals:`);
    console.log(`  - Total floors: ${totalFloors}`);
    console.log(`  - Total rooms: ${totalRooms}`);

    // Show sample of inserted data
    const sampleFloors = await Floor.find({})
      .populate('building_type_id', 'name')
      .limit(5);
    
    console.log('\n🔍 Sample floors with building types:');
    sampleFloors.forEach(floor => {
      console.log(`  - ${floor.floor_name} (${floor.building_type_id.name})`);
    });

    const sampleRooms = await Room.find({})
      .populate('floor_id', 'floor_name')
      .populate('building_type_id', 'name')
      .limit(5);
    
    console.log('\n🔍 Sample rooms with floors and building types:');
    sampleRooms.forEach(room => {
      console.log(`  - ${room.name} (Floor: ${room.floor_id.floor_name}, Building: ${room.building_type_id.name})`);
    });

  } catch (error) {
    console.error('❌ Error seeding floors and rooms:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Get JSON file path from command line arguments
const jsonFilePath = process.argv[2];

if (!jsonFilePath) {
  console.error('❌ Please provide a JSON file path as an argument');
  console.log('Usage: node seedFloorsRoomsFromJSON.js <jsonFilePath>');
  console.log('Example: node seedFloorsRoomsFromJSON.js ../residential_structure_seed_data.json');
  process.exit(1);
}

// Run the seed function
seedFloorsRoomsFromJSON(jsonFilePath); 