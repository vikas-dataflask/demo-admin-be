const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Lighting products data structure
const lightingProducts = [
  {
    name: 'LED Panel Light',
    mounting_type: 'recessed',
    application: 'indoor',
    description: 'LED panel light for false ceiling applications',
    capacities: [
      { rating: '9 watts', model_no: 'LP-9W', manufacturer: 'Philips' },
      { rating: '18 watts', model_no: 'LP-18W', manufacturer: 'Philips' },
      { rating: '24 watts', model_no: 'LP-24W', manufacturer: 'Philips' },
      { rating: '36 watts', model_no: 'LP-36W', manufacturer: 'Philips' }
    ]
  },
  {
    name: 'LED Downlight',
    mounting_type: 'recessed',
    application: 'indoor',
    description: 'Round/Square recessed LED downlight',
    capacities: [
      { rating: '6 watts', model_no: 'DL-6W', manufacturer: 'Havells' },
      { rating: '9 watts', model_no: 'DL-9W', manufacturer: 'Havells' },
      { rating: '12 watts', model_no: 'DL-12W', manufacturer: 'Havells' },
      { rating: '15 watts', model_no: 'DL-15W', manufacturer: 'Havells' }
    ]
  },
  {
    name: 'Surface-Mounted LED Light',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Surface mounted LED light fixture',
    capacities: [
      { rating: '12 watts', model_no: 'SML-12W', manufacturer: 'Crompton' },
      { rating: '18 watts', model_no: 'SML-18W', manufacturer: 'Crompton' },
      { rating: '24 watts', model_no: 'SML-24W', manufacturer: 'Crompton' }
    ]
  },
  {
    name: 'LED Tube Light',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'LED tube light (Batton or T5/T8 style)',
    capacities: [
      { rating: '9 watts', model_no: 'TL-9W', manufacturer: 'Osram' },
      { rating: '12 watts', model_no: 'TL-12W', manufacturer: 'Osram' },
      { rating: '18 watts', model_no: 'TL-18W', manufacturer: 'Osram' },
      { rating: '24 watts', model_no: 'TL-24W', manufacturer: 'Osram' }
    ]
  },
  {
    name: 'Recessed Modular Fitting',
    mounting_type: 'recessed',
    application: 'indoor',
    description: 'Recessed modular fitting (fluorescent or LED grid)',
    capacities: [
      { rating: '18 watts', model_no: 'RMF-18W', manufacturer: 'Bajaj' },
      { rating: '24 watts', model_no: 'RMF-24W', manufacturer: 'Bajaj' },
      { rating: '36 watts', model_no: 'RMF-36W', manufacturer: 'Bajaj' }
    ]
  },
  {
    name: 'Suspended Linear Light',
    mounting_type: 'suspended',
    application: 'indoor',
    description: 'Suspended linear LED light fixture',
    capacities: [
      { rating: '24 watts', model_no: 'SLL-24W', manufacturer: 'Syska' },
      { rating: '36 watts', model_no: 'SLL-36W', manufacturer: 'Syska' },
      { rating: '48 watts', model_no: 'SLL-48W', manufacturer: 'Syska' }
    ]
  },
  {
    name: 'Cove Light',
    mounting_type: 'recessed',
    application: 'indoor',
    description: 'LED strip for false ceiling cove lighting',
    capacities: [
      { rating: '12 watts/meter', model_no: 'CL-12W', manufacturer: 'Wipro' },
      { rating: '18 watts/meter', model_no: 'CL-18W', manufacturer: 'Wipro' },
      { rating: '24 watts/meter', model_no: 'CL-24W', manufacturer: 'Wipro' }
    ]
  },
  {
    name: 'Track Light',
    mounting_type: 'track',
    application: 'indoor',
    description: 'Spotlight on rails for accent lighting',
    capacities: [
      { rating: '6 watts', model_no: 'TRL-6W', manufacturer: 'Panasonic' },
      { rating: '9 watts', model_no: 'TRL-9W', manufacturer: 'Panasonic' },
      { rating: '12 watts', model_no: 'TRL-12W', manufacturer: 'Panasonic' }
    ]
  },
  {
    name: 'Wall Washer Light',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Wall washing LED light fixture',
    capacities: [
      { rating: '18 watts', model_no: 'WWL-18W', manufacturer: 'GE' },
      { rating: '24 watts', model_no: 'WWL-24W', manufacturer: 'GE' },
      { rating: '36 watts', model_no: 'WWL-36W', manufacturer: 'GE' }
    ]
  },
  {
    name: 'Bollard Light',
    mounting_type: 'surface',
    application: 'outdoor',
    description: 'Bollard light for corridors and lobbies',
    capacities: [
      { rating: '12 watts', model_no: 'BL-12W', manufacturer: 'Schneider' },
      { rating: '18 watts', model_no: 'BL-18W', manufacturer: 'Schneider' },
      { rating: '24 watts', model_no: 'BL-24W', manufacturer: 'Schneider' }
    ]
  },
  {
    name: 'Flood Light',
    mounting_type: 'surface',
    application: 'outdoor',
    description: 'High power flood light for outdoor applications',
    capacities: [
      { rating: '50 watts', model_no: 'FL-50W', manufacturer: 'Havells' },
      { rating: '100 watts', model_no: 'FL-100W', manufacturer: 'Havells' },
      { rating: '150 watts', model_no: 'FL-150W', manufacturer: 'Havells' },
      { rating: '200 watts', model_no: 'FL-200W', manufacturer: 'Havells' }
    ]
  },
  {
    name: 'Street Light / Pole Light',
    mounting_type: 'pole',
    application: 'outdoor',
    description: 'LED street light for road lighting',
    capacities: [
      { rating: '30 watts', model_no: 'SL-30W', manufacturer: 'Philips' },
      { rating: '50 watts', model_no: 'SL-50W', manufacturer: 'Philips' },
      { rating: '80 watts', model_no: 'SL-80W', manufacturer: 'Philips' },
      { rating: '120 watts', model_no: 'SL-120W', manufacturer: 'Philips' }
    ]
  },
  {
    name: 'High Mast Light',
    mounting_type: 'pole',
    application: 'outdoor',
    description: 'High mast lighting for large areas',
    capacities: [
      { rating: '200 watts', model_no: 'HML-200W', manufacturer: 'Crompton' },
      { rating: '400 watts', model_no: 'HML-400W', manufacturer: 'Crompton' },
      { rating: '600 watts', model_no: 'HML-600W', manufacturer: 'Crompton' }
    ]
  },
  {
    name: 'Wall Mounted Bulkhead Light',
    mounting_type: 'surface',
    application: 'both',
    description: 'Wall mounted bulkhead light for indoor/outdoor use',
    capacities: [
      { rating: '9 watts', model_no: 'WMBL-9W', manufacturer: 'Bajaj' },
      { rating: '12 watts', model_no: 'WMBL-12W', manufacturer: 'Bajaj' },
      { rating: '18 watts', model_no: 'WMBL-18W', manufacturer: 'Bajaj' }
    ]
  },
  {
    name: 'Facade Light / Building Uplighter',
    mounting_type: 'surface',
    application: 'outdoor',
    description: 'Facade lighting for building exteriors',
    capacities: [
      { rating: '24 watts', model_no: 'FL-24W', manufacturer: 'Syska' },
      { rating: '36 watts', model_no: 'FL-36W', manufacturer: 'Syska' },
      { rating: '48 watts', model_no: 'FL-48W', manufacturer: 'Syska' }
    ]
  },
  {
    name: 'Landscape Light / In-ground Light',
    mounting_type: 'in-ground',
    application: 'outdoor',
    description: 'In-ground landscape lighting',
    capacities: [
      { rating: '6 watts', model_no: 'LL-6W', manufacturer: 'Wipro' },
      { rating: '9 watts', model_no: 'LL-9W', manufacturer: 'Wipro' },
      { rating: '12 watts', model_no: 'LL-12W', manufacturer: 'Wipro' }
    ]
  },
  {
    name: 'Gate Light',
    mounting_type: 'surface',
    application: 'outdoor',
    description: 'LED gate light for entrance areas',
    capacities: [
      { rating: '9 watts', model_no: 'GL-9W', manufacturer: 'Osram' },
      { rating: '12 watts', model_no: 'GL-12W', manufacturer: 'Osram' },
      { rating: '18 watts', model_no: 'GL-18W', manufacturer: 'Osram' }
    ]
  }
];

async function seedLightingProducts() {
  try {
    console.log('🌱 Starting Lighting Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Electrical discipline and Lighting subcategory
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: 'Electrical' });
    if (!electricalDiscipline) {
      console.error('❌ Electrical discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const lightingSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'LIGHTING', 
      discipline_id: electricalDiscipline._id 
    });
    if (!lightingSubCategory) {
      console.error('❌ Lighting subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Electrical discipline: ${electricalDiscipline.name}`);
    console.log(`✅ Found Lighting subcategory: ${lightingSubCategory.name}`);

    // Clear existing products and capacities
    await Product.deleteMany({ sub_category_id: lightingSubCategory._id });
    console.log('🧹 Cleared existing lighting products');

    // Insert products and their capacities
    console.log('📝 Inserting Lighting Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of lightingProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: lightingSubCategory._id,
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
    console.log(`📁 Subcategory: ${lightingSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: lightingSubCategory._id })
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

    console.log('\n🎉 Lighting Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding lighting products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedLightingProducts(); 