const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// HVAC VRV/VRF products data structure
const hvacVRVProducts = [
  {
    name: 'Outdoor Unit (ODU – Heat Pump/Heat Recovery)',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Outdoor units for VRV/VRF systems with heat pump and heat recovery capabilities',
    capacities: [
      { rating: '5 HP', model_no: 'ODU-5HP', manufacturer: 'Daikin' },
      { rating: '8 HP', model_no: 'ODU-8HP', manufacturer: 'Daikin' },
      { rating: '10 HP', model_no: 'ODU-10HP', manufacturer: 'Daikin' },
      { rating: '12 HP', model_no: 'ODU-12HP', manufacturer: 'Daikin' },
      { rating: '14 HP', model_no: 'ODU-14HP', manufacturer: 'Daikin' },
      { rating: '16 HP', model_no: 'ODU-16HP', manufacturer: 'Daikin' },
      { rating: '18 HP', model_no: 'ODU-18HP', manufacturer: 'Daikin' },
      { rating: '20 HP', model_no: 'ODU-20HP', manufacturer: 'Daikin' },
      { rating: '24 HP', model_no: 'ODU-24HP', manufacturer: 'Daikin' },
      { rating: '30 HP', model_no: 'ODU-30HP', manufacturer: 'Daikin' },
      { rating: '36 HP', model_no: 'ODU-36HP', manufacturer: 'Daikin' },
      { rating: '48 HP', model_no: 'ODU-48HP', manufacturer: 'Daikin' },
      { rating: '54 HP', model_no: 'ODU-54HP', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Wall-Mounted Indoor Unit',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Wall-mounted indoor units for VRV/VRF systems',
    capacities: [
      { rating: '0.8 TR', model_no: 'IDU-WALL-0.8TR', manufacturer: 'Daikin' },
      { rating: '1.0 TR', model_no: 'IDU-WALL-1.0TR', manufacturer: 'Daikin' },
      { rating: '1.5 TR', model_no: 'IDU-WALL-1.5TR', manufacturer: 'Daikin' },
      { rating: '2.0 TR', model_no: 'IDU-WALL-2.0TR', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Cassette Type Indoor Unit (4-way)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: '4-way cassette type indoor units for VRV/VRF systems',
    capacities: [
      { rating: '1.0 TR', model_no: 'IDU-CASS-1.0TR', manufacturer: 'Daikin' },
      { rating: '1.5 TR', model_no: 'IDU-CASS-1.5TR', manufacturer: 'Daikin' },
      { rating: '2.0 TR', model_no: 'IDU-CASS-2.0TR', manufacturer: 'Daikin' },
      { rating: '2.5 TR', model_no: 'IDU-CASS-2.5TR', manufacturer: 'Daikin' },
      { rating: '3.0 TR', model_no: 'IDU-CASS-3.0TR', manufacturer: 'Daikin' },
      { rating: '4.0 TR', model_no: 'IDU-CASS-4.0TR', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Ductable Concealed Unit (Low/Medium/High Static)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Ductable concealed units for VRV/VRF systems with various static pressure options',
    capacities: [
      { rating: '1.5 TR', model_no: 'IDU-DUCT-1.5TR', manufacturer: 'Daikin' },
      { rating: '2.0 TR', model_no: 'IDU-DUCT-2.0TR', manufacturer: 'Daikin' },
      { rating: '3.0 TR', model_no: 'IDU-DUCT-3.0TR', manufacturer: 'Daikin' },
      { rating: '4.0 TR', model_no: 'IDU-DUCT-4.0TR', manufacturer: 'Daikin' },
      { rating: '5.0 TR', model_no: 'IDU-DUCT-5.0TR', manufacturer: 'Daikin' },
      { rating: '6.0 TR', model_no: 'IDU-DUCT-6.0TR', manufacturer: 'Daikin' },
      { rating: '8.0 TR', model_no: 'IDU-DUCT-8.0TR', manufacturer: 'Daikin' },
      { rating: '10.0 TR', model_no: 'IDU-DUCT-10.0TR', manufacturer: 'Daikin' },
      { rating: '12.0 TR', model_no: 'IDU-DUCT-12.0TR', manufacturer: 'Daikin' },
      { rating: '16.0 TR', model_no: 'IDU-DUCT-16.0TR', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Ceiling Suspended Unit',
    mounting_type: 'ceiling suspended',
    application: 'indoor',
    description: 'Ceiling suspended units for VRV/VRF systems',
    capacities: [
      { rating: '1.5 TR', model_no: 'IDU-SUSP-1.5TR', manufacturer: 'Daikin' },
      { rating: '2.0 TR', model_no: 'IDU-SUSP-2.0TR', manufacturer: 'Daikin' },
      { rating: '2.5 TR', model_no: 'IDU-SUSP-2.5TR', manufacturer: 'Daikin' },
      { rating: '4.0 TR', model_no: 'IDU-SUSP-4.0TR', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Floor Standing Unit',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Floor standing units for VRV/VRF systems',
    capacities: [
      { rating: '2.0 TR', model_no: 'IDU-FLOOR-2.0TR', manufacturer: 'Daikin' },
      { rating: '3.0 TR', model_no: 'IDU-FLOOR-3.0TR', manufacturer: 'Daikin' },
      { rating: '4.0 TR', model_no: 'IDU-FLOOR-4.0TR', manufacturer: 'Daikin' },
      { rating: '5.0 TR', model_no: 'IDU-FLOOR-5.0TR', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Branch Selector Box (BS Box)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Branch selector boxes for VRV/VRF refrigerant distribution',
    capacities: [
      { rating: '2-Port', model_no: 'BSB-2PORT', manufacturer: 'Daikin' },
      { rating: '3-Port', model_no: 'BSB-3PORT', manufacturer: 'Daikin' },
      { rating: '4-Port', model_no: 'BSB-4PORT', manufacturer: 'Daikin' }
    ]
  },
  {
    name: 'Copper Refrigerant Piping',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Copper refrigerant piping for VRV/VRF systems',
    capacities: [
      { rating: '6.35 mm', model_no: 'PIPE-6.35MM', manufacturer: 'KME' },
      { rating: '9.52 mm', model_no: 'PIPE-9.52MM', manufacturer: 'KME' },
      { rating: '12.7 mm', model_no: 'PIPE-12.7MM', manufacturer: 'KME' },
      { rating: '15.88 mm', model_no: 'PIPE-15.88MM', manufacturer: 'KME' },
      { rating: '19.05 mm', model_no: 'PIPE-19.05MM', manufacturer: 'KME' },
      { rating: '22.2 mm', model_no: 'PIPE-22.2MM', manufacturer: 'KME' },
      { rating: '28.6 mm', model_no: 'PIPE-28.6MM', manufacturer: 'KME' },
      { rating: '34.9 mm', model_no: 'PIPE-34.9MM', manufacturer: 'KME' },
      { rating: '41.28 mm', model_no: 'PIPE-41.28MM', manufacturer: 'KME' }
    ]
  },
  {
    name: 'Drain Pump (for IDUs)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Drain pumps for indoor unit condensate removal',
    capacities: [
      { rating: '10 LPH (750 mm lift)', model_no: 'DP-10LPH-750MM', manufacturer: 'Little Giant' },
      { rating: '20 LPH (1000 mm lift)', model_no: 'DP-20LPH-1000MM', manufacturer: 'Little Giant' },
      { rating: '30 LPH (1000 mm lift)', model_no: 'DP-30LPH-1000MM', manufacturer: 'Little Giant' }
    ]
  },
  {
    name: 'Controllers',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Controllers for VRV/VRF system operation and control',
    capacities: [
      { rating: 'Wired Remote Controller', model_no: 'CTRL-WIRED', manufacturer: 'Daikin' },
      { rating: 'Wireless Remote Controller', model_no: 'CTRL-WIRELESS', manufacturer: 'Daikin' },
      { rating: 'Central Controller', model_no: 'CTRL-CENTRAL', manufacturer: 'Daikin' },
      { rating: 'BMS Integration Module (BACnet / Modbus)', model_no: 'CTRL-BMS-BACNET', manufacturer: 'Daikin' }
    ]
  }
];

async function seedHVACVRVProducts() {
  try {
    console.log('🌱 Starting HVAC VRV/VRF Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get HVAC discipline and VRV/VRF subcategory
    const hvacDiscipline = await EngineeringDiscipline.findOne({ name: 'HVAC' });
    if (!hvacDiscipline) {
      console.error('❌ HVAC discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const vrvSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'VRF / VRV', 
      discipline_id: hvacDiscipline._id 
    });
    if (!vrvSubCategory) {
      console.error('❌ VRF / VRV subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found HVAC discipline: ${hvacDiscipline.name}`);
    console.log(`✅ Found VRF / VRV subcategory: ${vrvSubCategory.name}`);

    // Clear existing VRV/VRF products and capacities
    await Product.deleteMany({ sub_category_id: vrvSubCategory._id });
    console.log('🧹 Cleared existing VRV/VRF products');

    // Insert products and their capacities
    console.log('📝 Inserting HVAC VRV/VRF Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of hvacVRVProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: vrvSubCategory._id,
        discipline_id: hvacDiscipline._id,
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
    console.log(`🏗️  Discipline: ${hvacDiscipline.name}`);
    console.log(`📁 Subcategory: ${vrvSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: vrvSubCategory._id })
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

    console.log('\n🎉 HVAC VRV/VRF Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding HVAC VRV/VRF products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedHVACVRVProducts(); 