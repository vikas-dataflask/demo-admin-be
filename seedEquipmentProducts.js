const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Equipment products data structure
const equipmentProducts = [
  {
    name: 'Main LT Panel (MLTP)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Main Low Tension Panel for primary electrical distribution',
    capacities: [
      { rating: '100A', model_no: 'MLTP-100A', manufacturer: 'Schneider' },
      { rating: '250A', model_no: 'MLTP-250A', manufacturer: 'Schneider' },
      { rating: '400A', model_no: 'MLTP-400A', manufacturer: 'Schneider' },
      { rating: '630A', model_no: 'MLTP-630A', manufacturer: 'Schneider' },
      { rating: '800A', model_no: 'MLTP-800A', manufacturer: 'Schneider' },
      { rating: '1000A', model_no: 'MLTP-1000A', manufacturer: 'Schneider' },
      { rating: '1600A', model_no: 'MLTP-1600A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: 'Main HT Panel',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Main High Tension Panel for primary electrical distribution',
    capacities: [
      { rating: '11kV / 400A', model_no: 'MHT-11KV-400A', manufacturer: 'Siemens' },
      { rating: '11kV / 800A', model_no: 'MHT-11KV-800A', manufacturer: 'Siemens' },
      { rating: '11kV / 1200A', model_no: 'MHT-11KV-1200A', manufacturer: 'Siemens' },
      { rating: '11kV / 1600A', model_no: 'MHT-11KV-1600A', manufacturer: 'Siemens' },
      { rating: '11kV / 2000A', model_no: 'MHT-11KV-2000A', manufacturer: 'Siemens' },
      { rating: '33kV / 400A', model_no: 'MHT-33KV-400A', manufacturer: 'Siemens' },
      { rating: '33kV / 800A', model_no: 'MHT-33KV-800A', manufacturer: 'Siemens' },
      { rating: '33kV / 1200A', model_no: 'MHT-33KV-1200A', manufacturer: 'Siemens' },
      { rating: '33kV / 1600A', model_no: 'MHT-33KV-1600A', manufacturer: 'Siemens' },
      { rating: '33kV / 2000A', model_no: 'MHT-33KV-2000A', manufacturer: 'Siemens' }
    ]
  },
  {
    name: 'Sub Main LT Panel (SMDB)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Sub Main Distribution Board for secondary electrical distribution',
    capacities: [
      { rating: '63A', model_no: 'SMDB-63A', manufacturer: 'Havells' },
      { rating: '100A', model_no: 'SMDB-100A', manufacturer: 'Havells' },
      { rating: '250A', model_no: 'SMDB-250A', manufacturer: 'Havells' },
      { rating: '400A', model_no: 'SMDB-400A', manufacturer: 'Havells' }
    ]
  },
  {
    name: 'Automatic Power Factor Correction (APFC) Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Automatic Power Factor Correction panel for reactive power compensation',
    capacities: [
      { rating: '30 kVAR', model_no: 'APFC-30KVAR', manufacturer: 'L&T' },
      { rating: '60 kVAR', model_no: 'APFC-60KVAR', manufacturer: 'L&T' },
      { rating: '100 kVAR', model_no: 'APFC-100KVAR', manufacturer: 'L&T' },
      { rating: '150 kVAR', model_no: 'APFC-150KVAR', manufacturer: 'L&T' }
    ]
  },
  {
    name: 'Distribution Board (DB)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Distribution Board for final circuit distribution',
    capacities: [
      { rating: '6W', model_no: 'DB-6W', manufacturer: 'Havells' },
      { rating: '8W', model_no: 'DB-8W', manufacturer: 'Havells' },
      { rating: '12W', model_no: 'DB-12W', manufacturer: 'Havells' },
      { rating: '16W', model_no: 'DB-16W', manufacturer: 'Havells' },
      { rating: '18W', model_no: 'DB-18W', manufacturer: 'Havells' },
      { rating: '24W', model_no: 'DB-24W', manufacturer: 'Havells' },
      { rating: '32W', model_no: 'DB-32W', manufacturer: 'Havells' },
      { rating: '36W', model_no: 'DB-36W', manufacturer: 'Havells' }
    ]
  },
  {
    name: 'Changeover Panel / ATS Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Changeover panel for switching between main and backup power sources',
    capacities: [
      { rating: '100A', model_no: 'ATS-100A', manufacturer: 'Schneider' },
      { rating: '250A', model_no: 'ATS-250A', manufacturer: 'Schneider' },
      { rating: '630A', model_no: 'ATS-630A', manufacturer: 'Schneider' },
      { rating: '800A', model_no: 'ATS-800A', manufacturer: 'Schneider' },
      { rating: '1600A', model_no: 'ATS-1600A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: 'Automatic Transfer Switch (ATS)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Automatic Transfer Switch for seamless power source switching',
    capacities: [
      { rating: '63A', model_no: 'ATS-63A', manufacturer: 'Siemens' },
      { rating: '100A', model_no: 'ATS-100A', manufacturer: 'Siemens' },
      { rating: '400A', model_no: 'ATS-400A', manufacturer: 'Siemens' },
      { rating: '800A', model_no: 'ATS-800A', manufacturer: 'Siemens' },
      { rating: '1600A', model_no: 'ATS-1600A', manufacturer: 'Siemens' }
    ]
  },
  {
    name: 'Uninterruptible Power Supply (UPS)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Uninterruptible Power Supply for critical load backup',
    capacities: [
      { rating: '1 kVA', model_no: 'UPS-1KVA', manufacturer: 'APC' },
      { rating: '2 kVA', model_no: 'UPS-2KVA', manufacturer: 'APC' },
      { rating: '3 kVA', model_no: 'UPS-3KVA', manufacturer: 'APC' },
      { rating: '5 kVA', model_no: 'UPS-5KVA', manufacturer: 'APC' },
      { rating: '10 kVA', model_no: 'UPS-10KVA', manufacturer: 'APC' },
      { rating: '20 kVA', model_no: 'UPS-20KVA', manufacturer: 'APC' },
      { rating: '40 kVA', model_no: 'UPS-40KVA', manufacturer: 'APC' }
    ]
  },
  {
    name: 'Battery Bank',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Battery bank for UPS and backup power systems',
    capacities: [
      { rating: '12V / 26Ah', model_no: 'BAT-12V-26AH', manufacturer: 'Exide' },
      { rating: '12V / 65Ah', model_no: 'BAT-12V-65AH', manufacturer: 'Exide' },
      { rating: '12V / 100Ah', model_no: 'BAT-12V-100AH', manufacturer: 'Exide' },
      { rating: '12V / 150Ah', model_no: 'BAT-12V-150AH', manufacturer: 'Exide' },
      { rating: '12V / 200Ah', model_no: 'BAT-12V-200AH', manufacturer: 'Exide' }
    ]
  },
  {
    name: 'Diesel Generator (DG Set)',
    mounting_type: 'floor mounted',
    application: 'outdoor',
    description: 'Diesel Generator for backup power generation',
    capacities: [
      { rating: '15 kVA', model_no: 'DG-15KVA', manufacturer: 'Cummins' },
      { rating: '25 kVA', model_no: 'DG-25KVA', manufacturer: 'Cummins' },
      { rating: '62.5 kVA', model_no: 'DG-62.5KVA', manufacturer: 'Cummins' },
      { rating: '125 kVA', model_no: 'DG-125KVA', manufacturer: 'Cummins' },
      { rating: '250 kVA', model_no: 'DG-250KVA', manufacturer: 'Cummins' },
      { rating: '500 kVA', model_no: 'DG-500KVA', manufacturer: 'Cummins' }
    ]
  },
  {
    name: 'Busbar Trunking System (BBT)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Busbar Trunking System for power distribution',
    capacities: [
      { rating: '400A', model_no: 'BBT-400A', manufacturer: 'C&S' },
      { rating: '800A', model_no: 'BBT-800A', manufacturer: 'C&S' },
      { rating: '1000A', model_no: 'BBT-1000A', manufacturer: 'C&S' },
      { rating: '1600A', model_no: 'BBT-1600A', manufacturer: 'C&S' },
      { rating: '2500A', model_no: 'BBT-2500A', manufacturer: 'C&S' }
    ]
  },
  {
    name: 'Isolator / Disconnector Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Isolator panel for electrical isolation and maintenance',
    capacities: [
      { rating: '100A', model_no: 'ISO-100A', manufacturer: 'Schneider' },
      { rating: '250A', model_no: 'ISO-250A', manufacturer: 'Schneider' },
      { rating: '400A', model_no: 'ISO-400A', manufacturer: 'Schneider' },
      { rating: '630A', model_no: 'ISO-630A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: 'Metering Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Metering panel for electrical energy measurement',
    capacities: [
      { rating: '1Ø Digital', model_no: 'MP-1PH-DIG', manufacturer: 'L&T' },
      { rating: '3Ø Digital', model_no: 'MP-3PH-DIG', manufacturer: 'L&T' },
      { rating: 'Analog', model_no: 'MP-ANALOG', manufacturer: 'L&T' }
    ]
  },
  {
    name: 'Capacitor Bank',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Capacitor bank for power factor improvement',
    capacities: [
      { rating: '10 kVAR', model_no: 'CAP-10KVAR', manufacturer: 'L&T' },
      { rating: '25 kVAR', model_no: 'CAP-25KVAR', manufacturer: 'L&T' },
      { rating: '50 kVAR', model_no: 'CAP-50KVAR', manufacturer: 'L&T' },
      { rating: '100 kVAR', model_no: 'CAP-100KVAR', manufacturer: 'L&T' }
    ]
  },
  {
    name: 'Rising Mains',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Rising mains for vertical power distribution in buildings',
    capacities: [
      { rating: '200A', model_no: 'RM-200A', manufacturer: 'C&S' },
      { rating: '400A', model_no: 'RM-400A', manufacturer: 'C&S' },
      { rating: '800A', model_no: 'RM-800A', manufacturer: 'C&S' }
    ]
  }
];

async function seedEquipmentProducts() {
  try {
    console.log('🌱 Starting Equipment Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Electrical discipline and Equipment subcategory
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: 'Electrical' });
    if (!electricalDiscipline) {
      console.error('❌ Electrical discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const equipmentSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'EQUIPMENT', 
      discipline_id: electricalDiscipline._id 
    });
    if (!equipmentSubCategory) {
      console.error('❌ Equipment subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Electrical discipline: ${electricalDiscipline.name}`);
    console.log(`✅ Found Equipment subcategory: ${equipmentSubCategory.name}`);

    // Clear existing equipment products and capacities
    await Product.deleteMany({ sub_category_id: equipmentSubCategory._id });
    console.log('🧹 Cleared existing equipment products');

    // Insert products and their capacities
    console.log('📝 Inserting Equipment Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of equipmentProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: equipmentSubCategory._id,
        discipline_id: electricalDiscipline._id,
        mounting_type: productData.mounting_type,
        application: productData.application,
        description: productData.description
      });

      totalProducts++;

      // Create capacities for this product
      for (const capacityData of productData.capacities) {
        await ProductCapacity.create({
          product_id: product._id,
          rating: capacityData.rating,
          model_no: capacityData.model_no,
          manufacturer: capacityData.manufacturer
        });
        totalCapacities++;
      }

      console.log(`✅ Created product: ${product.name} with ${productData.capacities.length} capacities`);
    }

    // Display results
    console.log('\n📊 Seeding Results:');
    console.log('==================');
    console.log(`🏗️  Discipline: ${electricalDiscipline.name}`);
    console.log(`📁 Subcategory: ${equipmentSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: equipmentSubCategory._id })
      .populate('sub_category_id')
      .populate('discipline_id')
      .limit(5);

    for (const product of sampleProducts) {
      console.log(`\n🏷️  ${product.name}`);
      console.log(`   Mounting: ${product.mounting_type || 'Not specified'}`);
      console.log(`   Application: ${product.application}`);
      console.log(`   Description: ${product.description || 'No description'}`);

      const capacities = await ProductCapacity.find({ product_id: product._id });
      console.log(`   Capacities: ${capacities.length}`);
      capacities.forEach(capacity => {
        console.log(`     - ${capacity.rating} (${capacity.manufacturer || 'No manufacturer'})`);
      });
    }

    console.log('\n🎉 Equipment Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding equipment products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedEquipmentProducts(); 