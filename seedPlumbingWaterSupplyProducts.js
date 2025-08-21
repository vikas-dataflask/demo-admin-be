const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Plumbing Water Supply products data structure
const plumbingWaterSupplyProducts = [
  {
    name: 'Water Storage Tank',
    mounting_type: 'ground mounted',
    application: 'outdoor',
    description: 'Water storage tanks for domestic and commercial water supply systems',
    capacities: [
      { rating: '500 liters', model_no: 'WST-500L', manufacturer: 'Custom' },
      { rating: '1000 liters', model_no: 'WST-1000L', manufacturer: 'Custom' },
      { rating: '2000 liters', model_no: 'WST-2000L', manufacturer: 'Custom' },
      { rating: '5000 liters', model_no: 'WST-5000L', manufacturer: 'Custom' },
      { rating: '10,000 liters', model_no: 'WST-10000L', manufacturer: 'Custom' },
      { rating: '25,000 liters', model_no: 'WST-25000L', manufacturer: 'Custom' },
      { rating: 'RCC / HDPE / MS tank options', model_no: 'WST-MULTI', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Water Pump (Transfer / Boosting Pump)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Transfer and boosting pumps for water supply systems',
    capacities: [
      { rating: '1 HP – 1,000 LPH', model_no: 'WP-1HP-1000LPH', manufacturer: 'Kirloskar' },
      { rating: '2 HP – 2,000 LPH', model_no: 'WP-2HP-2000LPH', manufacturer: 'Kirloskar' },
      { rating: '3 HP – 3,000 LPH', model_no: 'WP-3HP-3000LPH', manufacturer: 'Kirloskar' },
      { rating: '5 HP – 5,000 LPH', model_no: 'WP-5HP-5000LPH', manufacturer: 'Kirloskar' },
      { rating: '7.5 HP – 7,500 LPH', model_no: 'WP-7.5HP-7500LPH', manufacturer: 'Kirloskar' },
      { rating: 'Centrifugal / Multistage vertical pumps', model_no: 'WP-CENTRIFUGAL', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Pressure Pump / Hydro-pneumatic System',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Hydro-pneumatic systems for pressurized water supply',
    capacities: [
      { rating: '500 LPH – 1 HP', model_no: 'PP-500LPH-1HP', manufacturer: 'Kirloskar' },
      { rating: '1,000 LPH – 2 HP', model_no: 'PP-1000LPH-2HP', manufacturer: 'Kirloskar' },
      { rating: '2,000 LPH – 3 HP', model_no: 'PP-2000LPH-3HP', manufacturer: 'Kirloskar' },
      { rating: 'With pressure tank: 100L, 200L, 500L', model_no: 'PP-TANK-100-500L', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Water Supply Piping (CPVC / GI / HDPE / PPR)',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Water supply piping systems for domestic and commercial applications',
    capacities: [
      { rating: '20 mm', model_no: 'WSP-20MM', manufacturer: 'Astral' },
      { rating: '25 mm', model_no: 'WSP-25MM', manufacturer: 'Astral' },
      { rating: '32 mm', model_no: 'WSP-32MM', manufacturer: 'Astral' },
      { rating: '40 mm', model_no: 'WSP-40MM', manufacturer: 'Astral' },
      { rating: '50 mm', model_no: 'WSP-50MM', manufacturer: 'Astral' },
      { rating: '65 mm', model_no: 'WSP-65MM', manufacturer: 'Astral' },
      { rating: '80 mm', model_no: 'WSP-80MM', manufacturer: 'Astral' },
      { rating: '100 mm', model_no: 'WSP-100MM', manufacturer: 'Astral' },
      { rating: 'Pressure rating: PN10 / PN16 / Sch-40', model_no: 'WSP-PN10-16', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Valves (Ball Valve / NRV / Gate Valve)',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Control valves for water supply systems',
    capacities: [
      { rating: '20 mm', model_no: 'VALVE-20MM', manufacturer: 'L&T' },
      { rating: '25 mm', model_no: 'VALVE-25MM', manufacturer: 'L&T' },
      { rating: '32 mm', model_no: 'VALVE-32MM', manufacturer: 'L&T' },
      { rating: '40 mm', model_no: 'VALVE-40MM', manufacturer: 'L&T' },
      { rating: '50 mm', model_no: 'VALVE-50MM', manufacturer: 'L&T' },
      { rating: '80 mm', model_no: 'VALVE-80MM', manufacturer: 'L&T' },
      { rating: '100 mm', model_no: 'VALVE-100MM', manufacturer: 'L&T' }
    ]
  },
  {
    name: 'Water Meter',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Water flow measurement devices for billing and monitoring',
    capacities: [
      { rating: '15 mm', model_no: 'WM-15MM', manufacturer: 'Itron' },
      { rating: '20 mm', model_no: 'WM-20MM', manufacturer: 'Itron' },
      { rating: '25 mm', model_no: 'WM-25MM', manufacturer: 'Itron' },
      { rating: '50 mm', model_no: 'WM-50MM', manufacturer: 'Itron' },
      { rating: '80 mm', model_no: 'WM-80MM', manufacturer: 'Itron' },
      { rating: 'Output: Pulse / Digital / Mechanical', model_no: 'WM-PULSE-DIGITAL', manufacturer: 'Itron' }
    ]
  },
  {
    name: 'Pump Controller / Float Switch',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Automated pump control systems with level monitoring',
    capacities: [
      { rating: 'Manual / Auto', model_no: 'PC-MANUAL-AUTO', manufacturer: 'Kirloskar' },
      { rating: 'Wired / Wireless', model_no: 'PC-WIRED-WIRELESS', manufacturer: 'Kirloskar' },
      { rating: 'Single / Dual Tank Operation', model_no: 'PC-SINGLE-DUAL', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Water Softener',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Water softening systems for hard water treatment',
    capacities: [
      { rating: '500 LPH', model_no: 'WS-500LPH', manufacturer: 'Kent' },
      { rating: '1000 LPH', model_no: 'WS-1000LPH', manufacturer: 'Kent' },
      { rating: '2000 LPH', model_no: 'WS-2000LPH', manufacturer: 'Kent' },
      { rating: '5000 LPH', model_no: 'WS-5000LPH', manufacturer: 'Kent' },
      { rating: 'Resin capacity: 50L, 100L', model_no: 'WS-RESIN-50-100L', manufacturer: 'Kent' }
    ]
  },
  {
    name: 'UV Water Disinfection Unit',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Ultraviolet water disinfection systems for potable water treatment',
    capacities: [
      { rating: '500 LPH', model_no: 'UV-500LPH', manufacturer: 'Kent' },
      { rating: '1000 LPH', model_no: 'UV-1000LPH', manufacturer: 'Kent' },
      { rating: '2000 LPH', model_no: 'UV-2000LPH', manufacturer: 'Kent' },
      { rating: 'SS304 housing, UV lamp inside', model_no: 'UV-SS304', manufacturer: 'Kent' }
    ]
  },
  {
    name: 'Pressure Tank (for H-P system)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Pressure tanks for hydro-pneumatic water supply systems',
    capacities: [
      { rating: '100 liters', model_no: 'PT-100L', manufacturer: 'Kirloskar' },
      { rating: '200 liters', model_no: 'PT-200L', manufacturer: 'Kirloskar' },
      { rating: '300 liters', model_no: 'PT-300L', manufacturer: 'Kirloskar' },
      { rating: '500 liters', model_no: 'PT-500L', manufacturer: 'Kirloskar' },
      { rating: 'With rubber diaphragm / SS body', model_no: 'PT-DIAPHRAGM-SS', manufacturer: 'Kirloskar' }
    ]
  }
];

async function seedPlumbingWaterSupplyProducts() {
  try {
    console.log('🌱 Starting Plumbing Water Supply Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Plumbing discipline and Water Supply subcategory
    const plumbingDiscipline = await EngineeringDiscipline.findOne({ name: 'Plumbing' });
    if (!plumbingDiscipline) {
      console.error('❌ Plumbing discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const waterSupplySubCategory = await EngineeringSubCategory.findOne({ 
      name: 'WATER SUPPLY', 
      discipline_id: plumbingDiscipline._id 
    });
    if (!waterSupplySubCategory) {
      console.error('❌ Water Supply subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Plumbing discipline: ${plumbingDiscipline.name}`);
    console.log(`✅ Found Water Supply subcategory: ${waterSupplySubCategory.name}`);

    // Clear existing water supply products and capacities
    await Product.deleteMany({ sub_category_id: waterSupplySubCategory._id });
    console.log('🧹 Cleared existing water supply products');

    // Insert products and their capacities
    console.log('📝 Inserting Plumbing Water Supply Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of plumbingWaterSupplyProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: waterSupplySubCategory._id,
        discipline_id: plumbingDiscipline._id,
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
    console.log(`🏗️  Discipline: ${plumbingDiscipline.name}`);
    console.log(`📁 Subcategory: ${waterSupplySubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: waterSupplySubCategory._id })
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

    console.log('\n🎉 Plumbing Water Supply Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding Plumbing water supply products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedPlumbingWaterSupplyProducts(); 