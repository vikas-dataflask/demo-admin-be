const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Power products data structure
const powerProducts = [
  {
    name: '1 Gang 1 Way Switch',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Single gang single way switch for basic lighting control',
    capacities: [
      { rating: '6A / 240V', model_no: 'SW-1G1W-6A', manufacturer: 'Havells' },
      { rating: '10A / 240V', model_no: 'SW-1G1W-10A', manufacturer: 'Havells' },
      { rating: '16A / 240V', model_no: 'SW-1G1W-16A', manufacturer: 'Havells' }
    ]
  },
  {
    name: '1 Gang 2 Way Switch',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Single gang two way switch for staircase lighting control',
    capacities: [
      { rating: '6A / 240V', model_no: 'SW-1G2W-6A', manufacturer: 'Havells' },
      { rating: '10A / 240V', model_no: 'SW-1G2W-10A', manufacturer: 'Havells' },
      { rating: '16A / 240V', model_no: 'SW-1G2W-16A', manufacturer: 'Havells' }
    ]
  },
  {
    name: '2 Gang 1 Way Switch',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Double gang single way switch for multiple lighting control',
    capacities: [
      { rating: '6A / 240V', model_no: 'SW-2G1W-6A', manufacturer: 'Havells' },
      { rating: '10A / 240V', model_no: 'SW-2G1W-10A', manufacturer: 'Havells' },
      { rating: '16A / 240V', model_no: 'SW-2G1W-16A', manufacturer: 'Havells' }
    ]
  },
  {
    name: 'Bell Push Switch',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Bell push switch for doorbell applications',
    capacities: [
      { rating: '5A / 240V', model_no: 'BP-5A', manufacturer: 'Philips' },
      { rating: '6A / 240V', model_no: 'BP-6A', manufacturer: 'Philips' }
    ]
  },
  {
    name: 'Dimmer Switch',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Dimmer switch for adjustable lighting control',
    capacities: [
      { rating: '5A / 240V', model_no: 'DS-5A', manufacturer: 'Crompton' },
      { rating: '6A / 240V', model_no: 'DS-6A', manufacturer: 'Crompton' },
      { rating: '10A / 240V', model_no: 'DS-10A', manufacturer: 'Crompton' }
    ]
  },
  {
    name: 'Fan Regulator',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Fan regulator for ceiling fan speed control',
    capacities: [
      { rating: '5A / 240V', model_no: 'FR-5A', manufacturer: 'Bajaj' },
      { rating: '6A / 240V', model_no: 'FR-6A', manufacturer: 'Bajaj' },
      { rating: '10A / 240V', model_no: 'FR-10A', manufacturer: 'Bajaj' }
    ]
  },
  {
    name: '20A DP Switch with Indicator',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Double pole switch with indicator for high power applications',
    capacities: [
      { rating: '20A / 240V', model_no: 'DPS-20A', manufacturer: 'Schneider' },
      { rating: '25A / 240V', model_no: 'DPS-25A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: '32A DP Switch with Indicator',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Double pole switch with indicator for industrial applications',
    capacities: [
      { rating: '32A / 415V', model_no: 'DPS-32A', manufacturer: 'Schneider' },
      { rating: '40A / 415V', model_no: 'DPS-40A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: '5A 2-Pin Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Two pin socket for low power devices',
    capacities: [
      { rating: '5A / 240V', model_no: 'S2P-5A', manufacturer: 'Havells' },
      { rating: '6A / 240V', model_no: 'S2P-6A', manufacturer: 'Havells' }
    ]
  },
  {
    name: '5A 3-Pin Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Three pin socket with earth connection',
    capacities: [
      { rating: '5A / 240V', model_no: 'S3P-5A', manufacturer: 'Havells' },
      { rating: '6A / 240V', model_no: 'S3P-6A', manufacturer: 'Havells' },
      { rating: '10A / 240V', model_no: 'S3P-10A', manufacturer: 'Havells' }
    ]
  },
  {
    name: '6A Universal Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Universal socket accepting multiple plug types',
    capacities: [
      { rating: '6A / 240V', model_no: 'US-6A', manufacturer: 'Philips' },
      { rating: '10A / 240V', model_no: 'US-10A', manufacturer: 'Philips' }
    ]
  },
  {
    name: '16A 3-Pin Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'High power three pin socket for heavy appliances',
    capacities: [
      { rating: '16A / 240V', model_no: 'S3P-16A', manufacturer: 'Havells' },
      { rating: '20A / 240V', model_no: 'S3P-20A', manufacturer: 'Havells' }
    ]
  },
  {
    name: '20A Power Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'High power socket for industrial equipment',
    capacities: [
      { rating: '20A / 240V', model_no: 'PS-20A', manufacturer: 'Schneider' },
      { rating: '25A / 240V', model_no: 'PS-25A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: '25A Socket (Industrial)',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Industrial grade socket for heavy machinery',
    capacities: [
      { rating: '25A / 415V', model_no: 'IS-25A', manufacturer: 'Schneider' },
      { rating: '32A / 415V', model_no: 'IS-32A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: '32A 3-Pin Socket (Industrial)',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Industrial three pin socket for high power applications',
    capacities: [
      { rating: '32A / 415V', model_no: 'IS3P-32A', manufacturer: 'Schneider' },
      { rating: '40A / 415V', model_no: 'IS3P-40A', manufacturer: 'Schneider' }
    ]
  },
  {
    name: 'USB Charger Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'USB charging socket for mobile devices',
    capacities: [
      { rating: '2.1A / 5V', model_no: 'USB-2.1A', manufacturer: 'Philips' },
      { rating: '3A / 5V', model_no: 'USB-3A', manufacturer: 'Philips' }
    ]
  },
  {
    name: 'USB + 16A Combo Socket',
    mounting_type: 'surface',
    application: 'indoor',
    description: 'Combination socket with USB charging and power outlet',
    capacities: [
      { rating: '16A / 240V + 2.1A / 5V', model_no: 'CS-16A-USB', manufacturer: 'Philips' },
      { rating: '20A / 240V + 3A / 5V', model_no: 'CS-20A-USB', manufacturer: 'Philips' }
    ]
  }
];

async function seedPowerProducts() {
  try {
    console.log('🌱 Starting Power Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Electrical discipline and Power subcategory
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: 'Electrical' });
    if (!electricalDiscipline) {
      console.error('❌ Electrical discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const powerSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'POWER', 
      discipline_id: electricalDiscipline._id 
    });
    if (!powerSubCategory) {
      console.error('❌ Power subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Electrical discipline: ${electricalDiscipline.name}`);
    console.log(`✅ Found Power subcategory: ${powerSubCategory.name}`);

    // Clear existing power products and capacities
    await Product.deleteMany({ sub_category_id: powerSubCategory._id });
    console.log('🧹 Cleared existing power products');

    // Insert products and their capacities
    console.log('📝 Inserting Power Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of powerProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: powerSubCategory._id,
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
    console.log(`📁 Subcategory: ${powerSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: powerSubCategory._id })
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

    console.log('\n🎉 Power Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding power products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedPowerProducts(); 