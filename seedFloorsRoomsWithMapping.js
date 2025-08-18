require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Import models
const BuildingType = require('./models/BuildingType');
const Floor = require('./models/Floor');
const Room = require('./models/Room');

// Building type name mappings
const buildingTypeMappings = {
  // Commercial mappings
  'Commercial': [
    'Office Building / IT Park',
    'Shopping Mall / Retail Store',
    'Hotel / Motel',
    'Restaurant / Food Court',
    'Bank / Financial Institution',
    'Convention Center',
    'Warehouse / Godown',
    'Cinema / Multiplex',
    'Petrol Pump / Fuel Station'
  ],
  // Healthcare mappings
  'Healthcare': [
    'Hospital (General / Multi-specialty)',
    'Clinic / Dispensary',
    'Dental Hospital',
    'Diagnostic Center',
    'Veterinary Hospital',
    'Nursing Home'
  ],
  // Industrial mappings
  'Industrial': [
    'Light Manufacturing Unit',
    'Heavy Industry / Factory',
    'Power Plant / Utility Station',
    'Food Processing Unit',
    'Cold Storage / Warehouse',
    'Pharmaceutical Plant'
  ],
  // Government mappings
  'Government': [
    'Police Station',
    'Fire Station',
    'Court / Judiciary Building',
    'Post Office',
    'Municipal Office',
    'Passport Office',
    'Government Guest House'
  ],
  // Assembly & Recreational mappings
  'Assembly & Recreational': [
    'Auditorium / Theater',
    'Sports Complex / Stadium',
    'Gym / Fitness Center',
    'Community Hall',
    'Religious Building (Temple, Church, Mosque)',
    'Museum / Art Gallery',
    'Zoo / Aquarium'
  ],
  // Transport mappings
  'Transport-Related': [
    'Airport Terminal',
    'Railway Station',
    'Bus Terminal',
    'Metro Station',
    'Toll Plaza',
    'Parking Garage / Multilevel Parking'
  ],
  // Hospitality mappings
  'Hospitality & Leisure': [
    'Resort',
    'Spa / Wellness Center',
    'Clubhouse / Lounge',
    'Amusement Park'
  ],
  // Research mappings
  'Research & Utility': [
    'Research Lab',
    'Data Center / Server Farm',
    'Pump Room',
    'STP / ETP Plant',
    'Substation'
  ]
};

async function seedFloorsRoomsWithMapping(jsonFilePath) {
  try {
    console.log('🏗️ Starting Floors and Rooms seeding from JSON with mapping...');
    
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
    for (const [jsonBuildingTypeName, floorsData] of Object.entries(jsonData)) {
      console.log(`\n🏢 Processing JSON building type: ${jsonBuildingTypeName}`);

      // Get mapped building types
      const mappedBuildingTypes = buildingTypeMappings[jsonBuildingTypeName] || [];
      
      if (mappedBuildingTypes.length === 0) {
        console.log(`⚠️ No mapping found for: ${jsonBuildingTypeName}`);
        continue;
      }

      console.log(`📋 Found ${mappedBuildingTypes.length} mapped building types for: ${jsonBuildingTypeName}`);

      // Process each mapped building type
      for (const mappedBuildingTypeName of mappedBuildingTypes) {
        console.log(`  🏢 Processing mapped building type: ${mappedBuildingTypeName}`);

        // Find building type in database
        const buildingType = await BuildingType.findOne({ name: mappedBuildingTypeName });
        
        if (!buildingType) {
          console.log(`    ⚠️ Building type not found in database: ${mappedBuildingTypeName}`);
          continue;
        }

        console.log(`    ✅ Found building type ID: ${buildingType._id}`);

        // Process each floor
        for (const [floorName, roomsList] of Object.entries(floorsData)) {
          console.log(`      📂 Processing floor: ${floorName}`);

          // Check if floor already exists
          let floor = await Floor.findOne({ 
            floor_name: floorName, 
            building_type_id: buildingType._id 
          });

          if (floor) {
            console.log(`        ⏭️ Floor already exists: ${floorName}`);
            totalFloorsSkipped++;
          } else {
            // Create new floor
            floor = await Floor.create({
              floor_name: floorName,
              building_type_id: buildingType._id,
              typical_usage: `Floor for ${mappedBuildingTypeName}`,
              floor_area_sqm: 0 // Default value, can be updated later
            });
            console.log(`        ➕ Created floor: ${floorName} (ID: ${floor._id})`);
            totalFloorsInserted++;
          }

          // Process each room in the floor
          for (const roomName of roomsList) {
            console.log(`          🚪 Processing room: ${roomName}`);

            // Check if room already exists
            const existingRoom = await Room.findOne({
              name: roomName,
              floor_id: floor._id,
              building_type_id: buildingType._id
            });

            if (existingRoom) {
              console.log(`            ⏭️ Room already exists: ${roomName}`);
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
              console.log(`            ➕ Created room: ${roomName}`);
              totalRoomsInserted++;
            }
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
  console.log('Usage: node seedFloorsRoomsWithMapping.js <jsonFilePath>');
  console.log('Example: node seedFloorsRoomsWithMapping.js ../../commercial_healthcare_industrial_structure_seed.json');
  process.exit(1);
}

// Run the seed function
seedFloorsRoomsWithMapping(jsonFilePath); 