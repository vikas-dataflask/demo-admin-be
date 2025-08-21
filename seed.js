require('dotenv').config();
const mongoose = require('mongoose');

// Import models
const BuildingCategory = require('./models/BuildingCategory');
const BuildingType = require('./models/BuildingType');
const Floor = require('./models/Floor');
const Room = require('./models/Room');
const EngineeringService = require('./models/EngineeringService');
const EngineeringCalculationParameter = require('./models/EngineeringCalculationParameter');

// Updated building categories
const buildingCategories = [
  { name: 'Residential Buildings', description: 'General description of Residential Buildings' },
  { name: 'Commercial Buildings', description: 'General description of Commercial Buildings' },
  { name: 'Healthcare Buildings', description: 'General description of Healthcare Buildings' },
  { name: 'Educational Buildings', description: 'General description of Educational Buildings' },
  { name: 'Industrial Buildings', description: 'General description of Industrial Buildings' },
  { name: 'Government Buildings', description: 'General description of Government Buildings' },
  { name: 'Assembly & Recreational Buildings', description: 'General description of Assembly & Recreational Buildings' },
  { name: 'Transport-Related Buildings', description: 'General description of Transport-Related Buildings' },
  { name: 'Hospitality & Leisure', description: 'General description of Hospitality & Leisure' },
  { name: 'Research & Utility', description: 'General description of Research & Utility' }
];

const buildingTypes = [
  { name: 'Hospital', description: 'General hospital with multiple departments' },
  { name: 'Office Building', description: 'Commercial office space' },
  { name: 'Hotel', description: 'Luxury hotel with rooms and amenities' },
  { name: 'School', description: 'Educational institution' },
  { name: 'Shopping Mall', description: 'Retail complex with multiple stores' }
];

const floors = [
  { floor_name: 'Ground Floor', typical_usage: 'Reception, Lobby', floor_area_sqm: 2000 },
  { floor_name: 'First Floor', typical_usage: 'Offices, Meeting Rooms', floor_area_sqm: 1800 },
  { floor_name: 'Second Floor', typical_usage: 'Patient Rooms, ICU', floor_area_sqm: 1600 },
  { floor_name: 'Basement', typical_usage: 'Parking, Storage', floor_area_sqm: 2500 }
];

const rooms = [
  { name: 'ICU', typical_area_sqm: 50, occupancy_density: 0.2, ventilation_type: 'Mechanical', daylight_requirement: 'Low' },
  { name: 'Conference Room', typical_area_sqm: 100, occupancy_density: 0.1, ventilation_type: 'Mechanical', daylight_requirement: 'Medium' },
  { name: 'Hotel Room', typical_area_sqm: 35, occupancy_density: 0.03, ventilation_type: 'Mechanical', daylight_requirement: 'Medium' },
  { name: 'Classroom', typical_area_sqm: 80, occupancy_density: 0.15, ventilation_type: 'Natural', daylight_requirement: 'High' },
  { name: 'Retail Store', typical_area_sqm: 200, occupancy_density: 0.05, ventilation_type: 'Mechanical', daylight_requirement: 'Medium' }
];

const engineeringServices = [
  { name: 'Lighting', notes: 'General lighting design and calculations' },
  { name: 'HVAC', notes: 'Heating, ventilation and air conditioning' },
  { name: 'Fire', notes: 'Fire detection and suppression systems' },
  { name: 'Plumbing', notes: 'Water supply and drainage systems' },
  { name: 'Electrical', notes: 'Power distribution and electrical systems' }
];

const engineeringParameters = [
  {
    city: 'Mumbai',
    service: 'Lighting',
    lux_level: 500,
    ach: 12,
    equipment_load_kw: 5,
    sensible_load_kw: 3,
    latent_load_kw: 1,
    water_demand_lph: 0,
    power_density_wsqm: 15,
    diversity_factor: 0.8,
    fixture_type: 'LED',
    cooling_type: 'Split AC'
  },
  {
    city: 'Delhi',
    service: 'HVAC',
    lux_level: 300,
    ach: 8,
    equipment_load_kw: 8,
    sensible_load_kw: 5,
    latent_load_kw: 2,
    water_demand_lph: 0,
    power_density_wsqm: 20,
    diversity_factor: 0.7,
    fixture_type: 'Fluorescent',
    cooling_type: 'Central AC'
  },
  {
    city: 'Bangalore',
    service: 'Electrical',
    lux_level: 400,
    ach: 10,
    equipment_load_kw: 6,
    sensible_load_kw: 4,
    latent_load_kw: 1.5,
    water_demand_lph: 0,
    power_density_wsqm: 18,
    diversity_factor: 0.75,
    fixture_type: 'LED',
    cooling_type: 'VRF'
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Remove categories not in the new list
    const keepNames = buildingCategories.map(cat => cat.name);
    const deleteResult = await BuildingCategory.deleteMany({ name: { $nin: keepNames } });
    console.log(`🗑️ Removed ${deleteResult.deletedCount} old categories not in the new list`);

    // Upsert Building Categories
    let upsertedCount = 0;
    for (const cat of buildingCategories) {
      const now = new Date();
      await BuildingCategory.findOneAndUpdate(
        { name: cat.name },
        { $set: { description: cat.description, updatedAt: now }, $setOnInsert: { createdAt: now } },
        { upsert: true, new: true }
      );
      upsertedCount++;
    }
    console.log(`✅ Upserted ${upsertedCount} building categories`);

    // Seed Building Types (link to first category)
    const buildingTypesWithCategory = buildingTypes.map((type, index) => ({
      ...type,
      category_id: createdCategories[index % createdCategories.length]._id
    }));
    const createdBuildingTypes = await BuildingType.insertMany(buildingTypesWithCategory);
    console.log(`✅ Created ${createdBuildingTypes.length} building types`);

    // Seed Floors (link to first building type)
    const floorsWithBuilding = floors.map(floor => ({
      ...floor,
      building_type_id: createdBuildingTypes[0]._id
    }));
    const createdFloors = await Floor.insertMany(floorsWithBuilding);
    console.log(`✅ Created ${createdFloors.length} floors`);

    // Seed Rooms (link to first building type and floor)
    const roomsWithRelations = rooms.map(room => ({
      ...room,
      building_type_id: createdBuildingTypes[0]._id,
      floor_id: createdFloors[0]._id
    }));
    const createdRooms = await Room.insertMany(roomsWithRelations);
    console.log(`✅ Created ${createdRooms.length} rooms`);

    // Seed Engineering Services (link to all rooms)
    const engineeringServicesWithRooms = engineeringServices.map(service => ({
      ...service,
      applicable_to_room_types: createdRooms.map(room => room._id)
    }));
    const createdServices = await EngineeringService.insertMany(engineeringServicesWithRooms);
    console.log(`✅ Created ${createdServices.length} engineering services`);

    // Seed Engineering Parameters (link to first building type and room)
    const parametersWithRelations = engineeringParameters.map(param => ({
      ...param,
      building_type_id: createdBuildingTypes[0]._id,
      room_type_id: createdRooms[0]._id
    }));
    const createdParameters = await EngineeringCalculationParameter.insertMany(parametersWithRelations);
    console.log(`✅ Created ${createdParameters.length} engineering parameters`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📊 Sample Data Summary:');
    console.log(`   Building Categories: ${createdCategories.length}`);
    console.log(`   Building Types: ${createdBuildingTypes.length}`);
    console.log(`   Floors: ${createdFloors.length}`);
    console.log(`   Rooms: ${createdRooms.length}`);
    console.log(`   Engineering Services: ${createdServices.length}`);
    console.log(`   Engineering Parameters: ${createdParameters.length}`);

    console.log('\n🔗 Sample API Endpoints:');
    console.log(`   GET /api/building-categories`);
    console.log(`   GET /api/building-types`);
    console.log(`   GET /api/floors`);
    console.log(`   GET /api/rooms`);
    console.log(`   GET /api/engineering-services`);
    console.log(`   GET /api/engineering-parameters`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the seed function
seedDatabase(); 