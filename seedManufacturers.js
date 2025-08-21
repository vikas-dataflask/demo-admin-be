const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Manufacturer = require('./models/Manufacturer');

// Manufacturer data structure
const manufacturerData = [
  // Electrical → Lighting
  { name: 'PHILIPS', discipline: 'Electrical', subCategory: 'LIGHTING' },
  { name: 'HAVELLS', discipline: 'Electrical', subCategory: 'LIGHTING' },
  { name: 'WIPRO', discipline: 'Electrical', subCategory: 'LIGHTING' },
  { name: 'BAJAJ', discipline: 'Electrical', subCategory: 'LIGHTING' },
  { name: 'SYSKA', discipline: 'Electrical', subCategory: 'LIGHTING' },

  // Electrical → Power
  { name: 'ABB Ltd', discipline: 'Electrical', subCategory: 'POWER' },
  { name: 'HAVELLS', discipline: 'Electrical', subCategory: 'POWER' },
  { name: 'LEGRAND', discipline: 'Electrical', subCategory: 'POWER' },
  { name: 'FINOLEX', discipline: 'Electrical', subCategory: 'POWER' },
  { name: 'SIEMENS', discipline: 'Electrical', subCategory: 'POWER' },

  // Electrical → Containment
  { name: 'POLYCAB', discipline: 'Electrical', subCategory: 'CONTAINMENT' },
  { name: 'HAVELLS', discipline: 'Electrical', subCategory: 'CONTAINMENT' },
  { name: 'FINOLEX', discipline: 'Electrical', subCategory: 'CONTAINMENT' },
  { name: 'KEI', discipline: 'Electrical', subCategory: 'CONTAINMENT' },
  { name: 'V-GUARD', discipline: 'Electrical', subCategory: 'CONTAINMENT' },

  // Electrical → Equipment
  { name: 'KIRLOSKAR', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'ASHOK', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'ESCORTS', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'KOHLER', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'CUMMINS', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'NAPTUNE', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'L&T', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'SIEMENS', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'ABB Ltd', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'EATON', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'SCHNEIDER', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'LUMINOUS', discipline: 'Electrical', subCategory: 'EQUIPMENT' },
  { name: 'MICROTEK', discipline: 'Electrical', subCategory: 'EQUIPMENT' },

  // HVAC → Chilled Water System
  { name: 'DAIKIN', discipline: 'HVAC', subCategory: 'CHILLED WATER SYSTEM' },
  { name: 'VOLTAS', discipline: 'HVAC', subCategory: 'CHILLED WATER SYSTEM' },
  { name: 'CARRIER', discipline: 'HVAC', subCategory: 'CHILLED WATER SYSTEM' },
  { name: 'BLUE STAR', discipline: 'HVAC', subCategory: 'CHILLED WATER SYSTEM' },
  { name: 'HITACHI', discipline: 'HVAC', subCategory: 'CHILLED WATER SYSTEM' },

  // HVAC → VRV/VRF
  { name: 'DAIKIN', discipline: 'HVAC', subCategory: 'VRF / VRV' },
  { name: 'VOLTAS', discipline: 'HVAC', subCategory: 'VRF / VRV' },
  { name: 'CARRIER', discipline: 'HVAC', subCategory: 'VRF / VRV' },
  { name: 'BLUE STAR', discipline: 'HVAC', subCategory: 'VRF / VRV' },
  { name: 'HITACHI', discipline: 'HVAC', subCategory: 'VRF / VRV' },

  // HVAC → Ventilation
  { name: 'KRUGGER', discipline: 'HVAC', subCategory: 'VENTILATION' },
  { name: 'SYSTEM AIR', discipline: 'HVAC', subCategory: 'VENTILATION' },
  { name: 'WITT', discipline: 'HVAC', subCategory: 'VENTILATION' },
  { name: 'VENTECH', discipline: 'HVAC', subCategory: 'VENTILATION' },
  { name: 'TERAL AEROTECH', discipline: 'HVAC', subCategory: 'VENTILATION' },

  // Fire Fighting → Hydrant System
  { name: 'TYCO', discipline: 'Fire Fighting', subCategory: 'HYDRANT SYSTEM' },
  { name: 'AGNI', discipline: 'Fire Fighting', subCategory: 'HYDRANT SYSTEM' },
  { name: 'APOLLO', discipline: 'Fire Fighting', subCategory: 'HYDRANT SYSTEM' },
  { name: 'SAFEX', discipline: 'Fire Fighting', subCategory: 'HYDRANT SYSTEM' },
  { name: 'HONEYWELL', discipline: 'Fire Fighting', subCategory: 'HYDRANT SYSTEM' },

  // Fire Fighting → Sprinkler System
  { name: 'CEASE FIRE', discipline: 'Fire Fighting', subCategory: 'SPRINKLER SYSTEM' },
  { name: 'SAFEGUARD', discipline: 'Fire Fighting', subCategory: 'SPRINKLER SYSTEM' },
  { name: 'SAPPHIRE', discipline: 'Fire Fighting', subCategory: 'SPRINKLER SYSTEM' },
  { name: 'NATIONAL', discipline: 'Fire Fighting', subCategory: 'SPRINKLER SYSTEM' },
  { name: 'TYCO', discipline: 'Fire Fighting', subCategory: 'SPRINKLER SYSTEM' },

  // Fire Fighting → Fire Extinguisher
  { name: 'FOAMTECH', discipline: 'Fire Fighting', subCategory: 'FIRE EXTINGUISHER' },
  { name: 'KANEX', discipline: 'Fire Fighting', subCategory: 'FIRE EXTINGUISHER' },
  { name: 'SAFEX', discipline: 'Fire Fighting', subCategory: 'FIRE EXTINGUISHER' },
  { name: 'SAFEGUARD', discipline: 'Fire Fighting', subCategory: 'FIRE EXTINGUISHER' },
  { name: 'SUPREMEX', discipline: 'Fire Fighting', subCategory: 'FIRE EXTINGUISHER' }
];

async function seedManufacturers() {
  try {
    console.log('🌱 Starting Manufacturers Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing manufacturers
    await Manufacturer.deleteMany({});
    console.log('🧹 Cleared existing manufacturers');

    // Insert manufacturers
    console.log('📝 Inserting Manufacturers...');
    let totalManufacturers = 0;
    let totalDisciplines = 0;
    let totalSubCategories = 0;

    const processedDisciplines = new Set();
    const processedSubCategories = new Set();

    for (const manufacturerItem of manufacturerData) {
      // Create manufacturer
      const manufacturer = await Manufacturer.create({
        name: manufacturerItem.name,
        discipline: manufacturerItem.discipline,
        subCategory: manufacturerItem.subCategory,
        description: `${manufacturerItem.name} - ${manufacturerItem.discipline} ${manufacturerItem.subCategory} equipment manufacturer`,
        country: 'India',
        isActive: true
      });

      totalManufacturers++;
      processedDisciplines.add(manufacturerItem.discipline);
      processedSubCategories.add(`${manufacturerItem.discipline}-${manufacturerItem.subCategory}`);

      console.log(`✅ Created manufacturer: ${manufacturer.name} for ${manufacturer.discipline} → ${manufacturer.subCategory}`);
    }

    totalDisciplines = processedDisciplines.size;
    totalSubCategories = processedSubCategories.size;

    // Display results
    console.log('\n📊 Seeding Results:');
    console.log('==================');
    console.log(`🏭 Total Manufacturers: ${totalManufacturers}`);
    console.log(`🏗️  Total Disciplines: ${totalDisciplines}`);
    console.log(`📁 Total SubCategories: ${totalSubCategories}`);

    // Show breakdown by discipline
    console.log('\n📋 Breakdown by Discipline:');
    const disciplines = Array.from(processedDisciplines);
    for (const discipline of disciplines) {
      const manufacturers = await Manufacturer.find({ discipline });
      console.log(`\n🏗️  ${discipline}: ${manufacturers.length} manufacturers`);
      
      // Group by subcategory
      const subCategories = [...new Set(manufacturers.map(m => m.subCategory))];
      for (const subCategory of subCategories) {
        const subCategoryManufacturers = manufacturers.filter(m => m.subCategory === subCategory);
        console.log(`   📁 ${subCategory}: ${subCategoryManufacturers.map(m => m.name).join(', ')}`);
      }
    }

    console.log('\n🎉 Manufacturers Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding manufacturers:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedManufacturers(); 