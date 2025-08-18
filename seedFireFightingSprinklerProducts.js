const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Fire Fighting Sprinkler System products data structure
const fireFightingSprinklerProducts = [
  {
    name: 'Sprinkler Head (Pendant / Upright / Sidewall)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Automatic sprinkler heads for fire suppression systems',
    capacities: [
      { rating: '68°C, 5 mm Bulb – ½" BSP Thread', model_no: 'SH-68C-5MM', manufacturer: 'Tyco' },
      { rating: '74°C, ½" BSP', model_no: 'SH-74C-BSP', manufacturer: 'Tyco' },
      { rating: '93°C, ½" BSP', model_no: 'SH-93C-BSP', manufacturer: 'Tyco' },
      { rating: 'K-Factor 80 (standard)', model_no: 'SH-K80', manufacturer: 'Tyco' },
      { rating: 'K-Factor 115 (high flow)', model_no: 'SH-K115', manufacturer: 'Tyco' }
    ]
  },
  {
    name: 'Sprinkler Piping',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Piping systems for sprinkler networks',
    capacities: [
      { rating: '25 mm Dia (MS/CPVC)', model_no: 'SP-25MM', manufacturer: 'Tata Steel' },
      { rating: '32 mm', model_no: 'SP-32MM', manufacturer: 'Tata Steel' },
      { rating: '40 mm', model_no: 'SP-40MM', manufacturer: 'Tata Steel' },
      { rating: '50 mm', model_no: 'SP-50MM', manufacturer: 'Tata Steel' },
      { rating: '65 mm', model_no: 'SP-65MM', manufacturer: 'Tata Steel' },
      { rating: '80 mm', model_no: 'SP-80MM', manufacturer: 'Tata Steel' },
      { rating: '100 mm', model_no: 'SP-100MM', manufacturer: 'Tata Steel' },
      { rating: 'Schedule: Sch-40 / Sch-80 / Class B/C', model_no: 'SP-SCH40-80', manufacturer: 'Tata Steel' }
    ]
  },
  {
    name: 'Alarm Valve (Wet Riser / Deluge Type)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Alarm valves for sprinkler system control',
    capacities: [
      { rating: '100 mm', model_no: 'AV-100MM', manufacturer: 'Tyco' },
      { rating: '150 mm', model_no: 'AV-150MM', manufacturer: 'Tyco' },
      { rating: 'Pressure Rating: 10–12 bar', model_no: 'AV-10-12BAR', manufacturer: 'Tyco' }
    ]
  },
  {
    name: 'Flow Switch',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Flow detection switches for sprinkler systems',
    capacities: [
      { rating: '25 mm to 150 mm', model_no: 'FS-25-150', manufacturer: 'Tyco' },
      { rating: 'Paddle type with micro switch', model_no: 'FS-PADDLE', manufacturer: 'Tyco' },
      { rating: 'Adjustable flow trip setting', model_no: 'FS-ADJUST', manufacturer: 'Tyco' }
    ]
  },
  {
    name: 'Pressure Switch',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Pressure monitoring switches for sprinkler systems',
    capacities: [
      { rating: 'Range: 0.5 to 12 bar', model_no: 'PS-0.5-12BAR', manufacturer: 'Wika' },
      { rating: 'Single stage / dual stage', model_no: 'PS-SINGLE-DUAL', manufacturer: 'Wika' },
      { rating: 'NO/NC configuration', model_no: 'PS-NO-NC', manufacturer: 'Wika' }
    ]
  },
  {
    name: 'Test and Drain Valve (with sight glass)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Test and drain valves with visual indicators',
    capacities: [
      { rating: '25 mm / 32 mm / 40 mm', model_no: 'TDV-25-40', manufacturer: 'Tyco' },
      { rating: 'Ball valve with orifice and drain', model_no: 'TDV-BALL-ORIFICE', manufacturer: 'Tyco' }
    ]
  },
  {
    name: 'Fire Pump (Sprinkler Pump – Electric / Diesel)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Dedicated fire pumps for sprinkler systems',
    capacities: [
      { rating: '2280 LPM – 60 m head', model_no: 'SP-2280LPM-60M', manufacturer: 'Kirloskar' },
      { rating: '2850 LPM – 75 HP', model_no: 'SP-2850LPM-75HP', manufacturer: 'Kirloskar' },
      { rating: '3000 LPM – 100 HP', model_no: 'SP-3000LPM-100HP', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Jockey Pump (Common for Hydrant and Sprinkler)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Jockey pumps for maintaining system pressure',
    capacities: [
      { rating: '180–300 LPM', model_no: 'JP-180-300LPM', manufacturer: 'Kirloskar' },
      { rating: '3 HP to 10 HP', model_no: 'JP-3-10HP', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Sprinkler Tank (Dedicated / Combined)',
    mounting_type: 'ground mounted',
    application: 'outdoor',
    description: 'Water storage tanks for sprinkler systems',
    capacities: [
      { rating: '25,000 L', model_no: 'ST-25KL', manufacturer: 'Custom' },
      { rating: '50,000 L', model_no: 'ST-50KL', manufacturer: 'Custom' },
      { rating: '100,000 L', model_no: 'ST-100KL', manufacturer: 'Custom' },
      { rating: '150,000 L', model_no: 'ST-150KL', manufacturer: 'Custom' },
      { rating: 'RCC / HDPE / MS', model_no: 'ST-RCC-HDPE-MS', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Zone Control Valve Assembly (ZCV)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Zone control valve assemblies with monitoring devices',
    capacities: [
      { rating: 'Butterfly Valve + Flow Switch + Pressure Gauge', model_no: 'ZCV-BF-FS-PG', manufacturer: 'Tyco' },
      { rating: 'Sizes: 65 mm / 80 mm / 100 mm', model_no: 'ZCV-65-100', manufacturer: 'Tyco' },
      { rating: 'With drain and pressure test points', model_no: 'ZCV-DRAIN-TEST', manufacturer: 'Tyco' }
    ]
  }
];

async function seedFireFightingSprinklerProducts() {
  try {
    console.log('🌱 Starting Fire Fighting Sprinkler Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Fire Fighting discipline and Sprinkler System subcategory
    const fireFightingDiscipline = await EngineeringDiscipline.findOne({ name: 'Fire Fighting' });
    if (!fireFightingDiscipline) {
      console.error('❌ Fire Fighting discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const sprinklerSystemSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'SPRINKLER SYSTEM', 
      discipline_id: fireFightingDiscipline._id 
    });
    if (!sprinklerSystemSubCategory) {
      console.error('❌ Sprinkler System subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Fire Fighting discipline: ${fireFightingDiscipline.name}`);
    console.log(`✅ Found Sprinkler System subcategory: ${sprinklerSystemSubCategory.name}`);

    // Clear existing sprinkler system products and capacities
    await Product.deleteMany({ sub_category_id: sprinklerSystemSubCategory._id });
    console.log('🧹 Cleared existing sprinkler system products');

    // Insert products and their capacities
    console.log('📝 Inserting Fire Fighting Sprinkler Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of fireFightingSprinklerProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: sprinklerSystemSubCategory._id,
        discipline_id: fireFightingDiscipline._id,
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
    console.log(`🏗️  Discipline: ${fireFightingDiscipline.name}`);
    console.log(`📁 Subcategory: ${sprinklerSystemSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: sprinklerSystemSubCategory._id })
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

    console.log('\n🎉 Fire Fighting Sprinkler Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding Fire Fighting sprinkler products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedFireFightingSprinklerProducts(); 