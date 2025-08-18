const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const Manufacturer = require('./models/Manufacturer');
const ProductSpecification = require('./models/ProductSpecification');
const ProductCapacity = require('./models/ProductCapacity');
const Location = require('./models/Location');

// Sample data for automatic seeding
const sampleData = {
  disciplines: [
    { name: 'Electrical', description: 'Electrical systems and components' },
    { name: 'HVAC', description: 'Heating, Ventilation, and Air Conditioning' },
    { name: 'Plumbing', description: 'Water supply and drainage systems' },
    { name: 'Fire Fighting', description: 'Fire detection and suppression systems' }
  ],
  
  subCategories: [
    // Electrical subcategories
    { name: 'Lighting', discipline_id: null, description: 'Lighting fixtures and systems' },
    { name: 'Power', discipline_id: null, description: 'Power distribution systems' },
    { name: 'Containment', discipline_id: null, description: 'Cable containment systems' },
    { name: 'Equipment', discipline_id: null, description: 'Electrical equipment' },
    
    // HVAC subcategories
    { name: 'Ventilation', discipline_id: null, description: 'Ventilation systems' },
    { name: 'Air Conditioning', discipline_id: null, description: 'Air conditioning systems' },
    { name: 'Chilled Water System', discipline_id: null, description: 'Chilled water systems' },
    { name: 'VRF / VRV', discipline_id: null, description: 'Variable Refrigerant Flow systems' },
    
    // Plumbing subcategories
    { name: 'Water Supply', discipline_id: null, description: 'Water supply systems' },
    { name: 'Drainage', discipline_id: null, description: 'Drainage systems' },
    
    // Fire Fighting subcategories
    { name: 'Fire Detection', discipline_id: null, description: 'Fire detection systems' },
    { name: 'Fire Suppression', discipline_id: null, description: 'Fire suppression systems' },
    { name: 'Hydrant System', discipline_id: null, description: 'Fire hydrant systems' },
    { name: 'Sprinkler System', discipline_id: null, description: 'Sprinkler systems' }
  ],
  
  manufacturers: [
    { name: 'PHILIPS', discipline: 'Electrical', subCategory: 'Lighting' },
    { name: 'HAVELLS', discipline: 'Electrical', subCategory: 'Lighting' },
    { name: 'WIPRO', discipline: 'Electrical', subCategory: 'Lighting' },
    { name: 'BAJAJ', discipline: 'Electrical', subCategory: 'Lighting' },
    { name: 'SYSKA', discipline: 'Electrical', subCategory: 'Lighting' },
    { name: 'ABB Ltd', discipline: 'Electrical', subCategory: 'Power' },
    { name: 'SIEMENS', discipline: 'Electrical', subCategory: 'Power' },
    { name: 'DAIKIN', discipline: 'HVAC', subCategory: 'Air Conditioning' },
    { name: 'VOLTAS', discipline: 'HVAC', subCategory: 'Air Conditioning' },
    { name: 'CARRIER', discipline: 'HVAC', subCategory: 'Air Conditioning' }
  ],
  
  products: [
    {
      name: 'Recessed Light Fixture',
      sub_category_id: null,
      discipline_id: null,
      mounting_type: 'Recessed',
      application: 'indoor',
      description: 'LED recessed light fixture for commercial applications',
      capacity: '9W'
    },
    {
      name: 'Surface Mounted Light',
      sub_category_id: null,
      discipline_id: null,
      mounting_type: 'Surface',
      application: 'indoor',
      description: 'Surface mounted LED light fixture',
      capacity: '12W'
    },
    {
      name: 'Air Handling Unit',
      sub_category_id: null,
      discipline_id: null,
      mounting_type: 'Floor Mounted',
      application: 'indoor',
      description: 'Commercial air handling unit',
      capacity: '5 Ton'
    },
    {
      name: 'Split AC Indoor Unit',
      sub_category_id: null,
      discipline_id: null,
      mounting_type: 'Wall Mounted',
      application: 'indoor',
      description: 'Wall mounted split AC indoor unit',
      capacity: '1.5 Ton'
    }
  ],
  
  locations: [
    { 
      country: 'India', 
      state: 'Maharashtra', 
      city: 'Mumbai',
      climate_zone: 'Tropical Wet and Dry',
      elevation_m: 14,
      ambient_temp_C: 27,
      relative_humidity: 70
    },
    { 
      country: 'India', 
      state: 'Delhi', 
      city: 'New Delhi',
      climate_zone: 'Semi-arid',
      elevation_m: 216,
      ambient_temp_C: 25,
      relative_humidity: 65
    },
    { 
      country: 'India', 
      state: 'Karnataka', 
      city: 'Bangalore',
      climate_zone: 'Tropical Savanna',
      elevation_m: 920,
      ambient_temp_C: 23,
      relative_humidity: 75
    },
    { 
      country: 'India', 
      state: 'Tamil Nadu', 
      city: 'Chennai',
      climate_zone: 'Tropical Wet and Dry',
      elevation_m: 6,
      ambient_temp_C: 28,
      relative_humidity: 80
    },
    { 
      country: 'India', 
      state: 'Telangana', 
      city: 'Hyderabad',
      climate_zone: 'Tropical Wet and Dry',
      elevation_m: 542,
      ambient_temp_C: 26,
      relative_humidity: 70
    }
  ]
};

async function seedDatabase() {
  try {
    console.log('🌱 Checking database connection...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
    
    // Check if basic structure exists
    const existingDisciplines = await EngineeringDiscipline.countDocuments();
    const existingLocations = await Location.countDocuments();
    
    if (existingDisciplines === 0) {
      console.log('📝 Creating basic engineering disciplines...');
      await EngineeringDiscipline.insertMany(sampleData.disciplines);
      console.log('✅ Created basic engineering disciplines');
    }
    
    if (existingLocations === 0) {
      console.log('📝 Creating basic locations...');
      await Location.insertMany(sampleData.locations);
      console.log('✅ Created basic locations');
    }
    
    console.log('✅ Database ready for admin panel data entry');
    console.log('💡 Use admin panel forms to add products, manufacturers, and specifications');
    
  } catch (error) {
    console.error('❌ Error checking database:', error);
    throw error;
  }
}

module.exports = { seedDatabase }; 