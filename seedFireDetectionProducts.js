const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Fire Detection products data structure
const fireDetectionProducts = [
  {
    name: 'Smoke Detector (Photoelectric)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Photoelectric smoke detector for early fire detection',
    capacities: [
      { rating: 'Coverage: 50 m²', model_no: 'SD-PHOTO-50', manufacturer: 'Honeywell' },
      { rating: 'Coverage: 60 m²', model_no: 'SD-PHOTO-60', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Heat Detector (Fixed/Rate of Rise)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Heat detector for temperature-based fire detection',
    capacities: [
      { rating: 'Coverage: 25 m²', model_no: 'HD-FIXED-25', manufacturer: 'Honeywell' },
      { rating: 'Coverage: 30 m²', model_no: 'HD-FIXED-30', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Multi-Sensor Detector',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Multi-sensor detector combining smoke and heat detection',
    capacities: [
      { rating: 'Coverage: 50 m²', model_no: 'MSD-50', manufacturer: 'Honeywell' },
      { rating: 'Coverage: 60 m²', model_no: 'MSD-60', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Beam Detector',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Beam detector for large area smoke detection',
    capacities: [
      { rating: 'Range: 50m', model_no: 'BD-50M', manufacturer: 'Honeywell' },
      { rating: 'Range: 100m', model_no: 'BD-100M', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Flame Detector (UV/IR)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Flame detector for open flame detection',
    capacities: [
      { rating: 'Range: 10m', model_no: 'FD-UVIR-10M', manufacturer: 'Honeywell' },
      { rating: 'Range: 25m', model_no: 'FD-UVIR-25M', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Aspirating Detector',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Aspirating smoke detector for sensitive environments',
    capacities: [
      { rating: 'Coverage: 100 m²', model_no: 'AD-100', manufacturer: 'Honeywell' },
      { rating: 'Coverage: 200 m²', model_no: 'AD-200', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Gas Detector (CO/CH₄/LPG)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Gas detector for carbon monoxide and flammable gas detection',
    capacities: [
      { rating: 'Range: 0–500 ppm', model_no: 'GD-500PPM', manufacturer: 'Honeywell' },
      { rating: 'Range: 0–1000 ppm', model_no: 'GD-1000PPM', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Manual Call Point (MCP)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Manual call point for manual fire alarm activation',
    capacities: [
      { rating: 'Type: Surface', model_no: 'MCP-SURFACE', manufacturer: 'Honeywell' },
      { rating: 'Type: Recessed', model_no: 'MCP-RECESSED', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Hooter / Buzzer',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Audible alarm device for fire alarm systems',
    capacities: [
      { rating: 'Volume: 90 dB, Voltage: 24V DC', model_no: 'HDR-90DB', manufacturer: 'Honeywell' },
      { rating: 'Volume: 120 dB, Voltage: 24V DC', model_no: 'HDR-120DB', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Sounder cum Flasher / AV Indicator',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Combined audible and visual alarm device',
    capacities: [
      { rating: 'Volume: 110 dB, Voltage: 24V DC', model_no: 'SF-110DB', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Fire Alarm Panel (Conventional)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Conventional fire alarm control panel',
    capacities: [
      { rating: 'Zones: 2 Zone', model_no: 'FAP-CONV-2Z', manufacturer: 'Honeywell' },
      { rating: 'Zones: 4 Zone', model_no: 'FAP-CONV-4Z', manufacturer: 'Honeywell' },
      { rating: 'Zones: 8 Zone', model_no: 'FAP-CONV-8Z', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Addressable Fire Alarm Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Addressable fire alarm control panel',
    capacities: [
      { rating: 'Loops: 1 Loop', model_no: 'FAP-ADDR-1L', manufacturer: 'Honeywell' },
      { rating: 'Loops: 2 Loop', model_no: 'FAP-ADDR-2L', manufacturer: 'Honeywell' },
      { rating: 'Loops: 4 Loop', model_no: 'FAP-ADDR-4L', manufacturer: 'Honeywell' },
      { rating: 'Loops: 8 Loop', model_no: 'FAP-ADDR-8L', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Repeater Panel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Repeater panel for fire alarm system extension',
    capacities: [
      { rating: 'Type: Addressable', model_no: 'RP-ADDR', manufacturer: 'Honeywell' },
      { rating: 'Type: Conventional', model_no: 'RP-CONV', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Relay Module',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Relay module for fire alarm system integration',
    capacities: [
      { rating: 'Channels: 1 Relay', model_no: 'RM-1CH', manufacturer: 'Honeywell' },
      { rating: 'Channels: 4 Relay', model_no: 'RM-4CH', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Input Module',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Input module for monitoring external devices',
    capacities: [
      { rating: 'Type: Digital Contact Monitoring', model_no: 'IM-DCM', manufacturer: 'Honeywell' }
    ]
  },
  {
    name: 'Loop Isolator',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Loop isolator for fire alarm loop protection',
    capacities: [
      { rating: 'Application: Per loop', model_no: 'LI-PER-LOOP', manufacturer: 'Honeywell' }
    ]
  }
];

async function seedFireDetectionProducts() {
  try {
    console.log('🌱 Starting Fire Detection Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Electrical discipline and Fire Detection subcategory
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: 'Electrical' });
    if (!electricalDiscipline) {
      console.error('❌ Electrical discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const fireDetectionSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'FIRE DETECTION', 
      discipline_id: electricalDiscipline._id 
    });
    if (!fireDetectionSubCategory) {
      console.error('❌ Fire Detection subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Electrical discipline: ${electricalDiscipline.name}`);
    console.log(`✅ Found Fire Detection subcategory: ${fireDetectionSubCategory.name}`);

    // Clear existing fire detection products and capacities
    await Product.deleteMany({ sub_category_id: fireDetectionSubCategory._id });
    console.log('🧹 Cleared existing fire detection products');

    // Insert products and their capacities
    console.log('📝 Inserting Fire Detection Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of fireDetectionProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: fireDetectionSubCategory._id,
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
    console.log(`📁 Subcategory: ${fireDetectionSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: fireDetectionSubCategory._id })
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

    console.log('\n🎉 Fire Detection Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding fire detection products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedFireDetectionProducts(); 