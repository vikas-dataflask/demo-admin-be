const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Location = require('./models/Location');

// Sample location data
const locations = [
  {
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    climate_zone: 'Hot & Humid',
    elevation_m: 14,
    ambient_temp_C: 35,
    relative_humidity: 75
  },
  {
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    climate_zone: 'Hot & Dry',
    elevation_m: 216,
    ambient_temp_C: 42,
    relative_humidity: 45
  },
  {
    country: 'India',
    state: 'Karnataka',
    city: 'Bangalore',
    climate_zone: 'Moderate',
    elevation_m: 920,
    ambient_temp_C: 28,
    relative_humidity: 65
  },
  {
    country: 'India',
    state: 'Tamil Nadu',
    city: 'Chennai',
    climate_zone: 'Hot & Humid',
    elevation_m: 6,
    ambient_temp_C: 38,
    relative_humidity: 80
  },
  {
    country: 'India',
    state: 'Gujarat',
    city: 'Ahmedabad',
    climate_zone: 'Hot & Dry',
    elevation_m: 53,
    ambient_temp_C: 40,
    relative_humidity: 50
  },
  {
    country: 'India',
    state: 'Telangana',
    city: 'Hyderabad',
    climate_zone: 'Hot & Dry',
    elevation_m: 542,
    ambient_temp_C: 36,
    relative_humidity: 55
  },
  {
    country: 'India',
    state: 'Kerala',
    city: 'Kochi',
    climate_zone: 'Hot & Humid',
    elevation_m: 2,
    ambient_temp_C: 32,
    relative_humidity: 85
  },
  {
    country: 'India',
    state: 'Punjab',
    city: 'Chandigarh',
    climate_zone: 'Moderate',
    elevation_m: 321,
    ambient_temp_C: 30,
    relative_humidity: 60
  },
  {
    country: 'India',
    state: 'Rajasthan',
    city: 'Jaipur',
    climate_zone: 'Hot & Dry',
    elevation_m: 431,
    ambient_temp_C: 38,
    relative_humidity: 40
  },
  {
    country: 'India',
    state: 'West Bengal',
    city: 'Kolkata',
    climate_zone: 'Hot & Humid',
    elevation_m: 9,
    ambient_temp_C: 34,
    relative_humidity: 78
  }
];

async function seedLocations() {
  try {
    console.log('🌱 Starting Location Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing locations
    await Location.deleteMany({});
    console.log('🧹 Cleared existing locations');

    // Insert locations
    console.log('📝 Inserting Locations...');
    const createdLocations = await Location.insertMany(locations);
    console.log(`✅ Inserted ${createdLocations.length} locations`);

    // Display results
    console.log('\n📊 Seeding Results:');
    console.log('==================');
    
    for (const location of createdLocations) {
      console.log(`📍 ${location.city}, ${location.state}, ${location.country}`);
      console.log(`   Climate Zone: ${location.climate_zone || 'Not specified'}`);
      console.log(`   Elevation: ${location.elevation_m || 'Not specified'}m`);
      console.log(`   Temperature: ${location.ambient_temp_C || 'Not specified'}°C`);
      console.log(`   Humidity: ${location.relative_humidity || 'Not specified'}%`);
      console.log('');
    }

    console.log('🎉 Location Seeding Completed Successfully!');
    console.log(`📈 Total Locations: ${createdLocations.length}`);

  } catch (error) {
    console.error('❌ Error seeding locations:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedLocations(); 