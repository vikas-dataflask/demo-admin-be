const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Containment (Cable) products data structure
const containmentProducts = [
  {
    name: 'PVC Insulated Single Core Copper Cable (1.1 kV)',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Single core copper cable for wiring and distribution',
    capacities: [
      { rating: '1.5 sq.mm – 18A', model_no: 'PVC-1.5', manufacturer: 'Polycab' },
      { rating: '2.5 sq.mm – 24A', model_no: 'PVC-2.5', manufacturer: 'Polycab' },
      { rating: '4 sq.mm – 32A', model_no: 'PVC-4', manufacturer: 'Polycab' },
      { rating: '6 sq.mm – 40A', model_no: 'PVC-6', manufacturer: 'Polycab' }
    ]
  },
  {
    name: 'XLPE Copper Armoured Cable (3.5C/4C)',
    mounting_type: 'underground',
    application: 'indoor',
    description: 'XLPE insulated copper armoured cable for power distribution',
    capacities: [
      { rating: '10 sq.mm – 50A', model_no: 'XLPE-CU-10', manufacturer: 'KEI' },
      { rating: '16 sq.mm – 70A', model_no: 'XLPE-CU-16', manufacturer: 'KEI' },
      { rating: '25 sq.mm – 95A', model_no: 'XLPE-CU-25', manufacturer: 'KEI' },
      { rating: '35 sq.mm – 115A', model_no: 'XLPE-CU-35', manufacturer: 'KEI' },
      { rating: '50 sq.mm – 140A', model_no: 'XLPE-CU-50', manufacturer: 'KEI' },
      { rating: '70 sq.mm – 175A', model_no: 'XLPE-CU-70', manufacturer: 'KEI' },
      { rating: '95 sq.mm – 215A', model_no: 'XLPE-CU-95', manufacturer: 'KEI' },
      { rating: '120 sq.mm – 245A', model_no: 'XLPE-CU-120', manufacturer: 'KEI' },
      { rating: '150 sq.mm – 275A', model_no: 'XLPE-CU-150', manufacturer: 'KEI' },
      { rating: '185 sq.mm – 315A', model_no: 'XLPE-CU-185', manufacturer: 'KEI' },
      { rating: '240 sq.mm – 365A', model_no: 'XLPE-CU-240', manufacturer: 'KEI' }
    ]
  },
  {
    name: 'XLPE Aluminium Armoured Cable (3.5C/4C)',
    mounting_type: 'underground',
    application: 'indoor',
    description: 'XLPE insulated aluminium armoured cable for power distribution',
    capacities: [
      { rating: '16 sq.mm – 35A', model_no: 'XLPE-AL-16', manufacturer: 'KEI' },
      { rating: '25 sq.mm – 60A', model_no: 'XLPE-AL-25', manufacturer: 'KEI' },
      { rating: '50 sq.mm – 100A', model_no: 'XLPE-AL-50', manufacturer: 'KEI' },
      { rating: '95 sq.mm – 160A', model_no: 'XLPE-AL-95', manufacturer: 'KEI' },
      { rating: '185 sq.mm – 250A', model_no: 'XLPE-AL-185', manufacturer: 'KEI' },
      { rating: '240 sq.mm – 300A', model_no: 'XLPE-AL-240', manufacturer: 'KEI' }
    ]
  },
  {
    name: 'Control Cable (Multicore Copper)',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Multicore copper control cable for automation and control circuits',
    capacities: [
      { rating: '1.5 sq.mm x 4C', model_no: 'CTRL-1.5-4C', manufacturer: 'Finolex' },
      { rating: '2.5 sq.mm x 4C', model_no: 'CTRL-2.5-4C', manufacturer: 'Finolex' },
      { rating: '2.5 sq.mm x 12C', model_no: 'CTRL-2.5-12C', manufacturer: 'Finolex' }
    ]
  },
  {
    name: 'Instrumentation Cable (Shielded)',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Shielded instrumentation cable for signal transmission',
    capacities: [
      { rating: '0.5 sq.mm x 2P', model_no: 'INST-0.5-2P', manufacturer: 'Polycab' },
      { rating: '0.75 sq.mm x 2P', model_no: 'INST-0.75-2P', manufacturer: 'Polycab' },
      { rating: '1.0 sq.mm x 3P', model_no: 'INST-1.0-3P', manufacturer: 'Polycab' }
    ]
  },
  {
    name: 'CAT6 LAN Cable (UTP/STP)',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'CAT6 LAN cable for data networking',
    capacities: [
      { rating: 'UTP – 100m roll', model_no: 'CAT6-UTP', manufacturer: 'D-Link' },
      { rating: 'STP – 100m roll', model_no: 'CAT6-STP', manufacturer: 'D-Link' }
    ]
  },
  {
    name: 'Coaxial Cable',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Coaxial cable for TV and CCTV signal transmission',
    capacities: [
      { rating: 'RG6', model_no: 'COAX-RG6', manufacturer: 'Finolex' },
      { rating: 'RG11', model_no: 'COAX-RG11', manufacturer: 'Finolex' }
    ]
  },
  {
    name: 'Fiber Optic Cable',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Fiber optic cable for high-speed data transmission',
    capacities: [
      { rating: '4 Core SM', model_no: 'FO-4C-SM', manufacturer: 'Sterlite' },
      { rating: '8 Core MM', model_no: 'FO-8C-MM', manufacturer: 'Sterlite' }
    ]
  },
  {
    name: 'Fire Alarm Cable (Red)',
    mounting_type: 'cable tray',
    application: 'indoor',
    description: 'Red fire alarm cable for fire detection systems',
    capacities: [
      { rating: '1.5 sq.mm x 2C FRLS', model_no: 'FIRE-1.5-2C', manufacturer: 'Polycab' }
    ]
  }
];

async function seedContainmentProducts() {
  try {
    console.log('🌱 Starting Containment (Cable) Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Electrical discipline and Containment subcategory
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: 'Electrical' });
    if (!electricalDiscipline) {
      console.error('❌ Electrical discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const containmentSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'CONTAINMENT', 
      discipline_id: electricalDiscipline._id 
    });
    if (!containmentSubCategory) {
      console.error('❌ Containment subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Electrical discipline: ${electricalDiscipline.name}`);
    console.log(`✅ Found Containment subcategory: ${containmentSubCategory.name}`);

    // Clear existing containment products and capacities
    await Product.deleteMany({ sub_category_id: containmentSubCategory._id });
    console.log('🧹 Cleared existing containment products');

    // Insert products and their capacities
    console.log('📝 Inserting Containment Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of containmentProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: containmentSubCategory._id,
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
    console.log(`📁 Subcategory: ${containmentSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: containmentSubCategory._id })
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

    console.log('\n🎉 Containment Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding containment products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedContainmentProducts(); 