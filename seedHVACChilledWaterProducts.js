const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// HVAC Chilled Water System products data structure
const hvacChilledWaterProducts = [
  {
    name: 'Chiller (Air-Cooled / Water-Cooled)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Air-cooled and water-cooled chillers for chilled water generation',
    capacities: [
      { rating: '10 TR', model_no: 'CH-AC-10TR', manufacturer: 'Carrier' },
      { rating: '25 TR', model_no: 'CH-AC-25TR', manufacturer: 'Carrier' },
      { rating: '50 TR', model_no: 'CH-AC-50TR', manufacturer: 'Carrier' },
      { rating: '100 TR', model_no: 'CH-AC-100TR', manufacturer: 'Carrier' },
      { rating: '250 TR', model_no: 'CH-AC-250TR', manufacturer: 'Carrier' },
      { rating: '500 TR', model_no: 'CH-AC-500TR', manufacturer: 'Carrier' },
      { rating: '1000 TR', model_no: 'CH-AC-1000TR', manufacturer: 'Carrier' },
      { rating: '2000 TR', model_no: 'CH-AC-2000TR', manufacturer: 'Carrier' }
    ]
  },
  {
    name: 'Chilled Water Pump (End suction / Inline / Split casing)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Pumps for chilled water circulation in HVAC systems',
    capacities: [
      { rating: '1 HP (10 m³/hr @ 15m head)', model_no: 'CWP-1HP', manufacturer: 'Grundfos' },
      { rating: '5 HP (20 m³/hr @ 20m head)', model_no: 'CWP-5HP', manufacturer: 'Grundfos' },
      { rating: '10 HP (40 m³/hr @ 25m head)', model_no: 'CWP-10HP', manufacturer: 'Grundfos' },
      { rating: '20 HP (60 m³/hr @ 30m head)', model_no: 'CWP-20HP', manufacturer: 'Grundfos' },
      { rating: '50 HP (100 m³/hr @ 35m head)', model_no: 'CWP-50HP', manufacturer: 'Grundfos' }
    ]
  },
  {
    name: 'Condenser Water Pump',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Pumps for condenser water circulation in water-cooled systems',
    capacities: [
      { rating: '10 HP (40 m³/hr @ 20m head)', model_no: 'CWP-COND-10HP', manufacturer: 'Grundfos' },
      { rating: '20 HP (80 m³/hr @ 30m head)', model_no: 'CWP-COND-20HP', manufacturer: 'Grundfos' },
      { rating: '50 HP (150 m³/hr @ 35m head)', model_no: 'CWP-COND-50HP', manufacturer: 'Grundfos' }
    ]
  },
  {
    name: 'Cooling Tower (Induced draft)',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Induced draft cooling towers for heat rejection',
    capacities: [
      { rating: '10 TR', model_no: 'CT-ID-10TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '50 TR', model_no: 'CT-ID-50TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '100 TR', model_no: 'CT-ID-100TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '250 TR', model_no: 'CT-ID-250TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '500 TR', model_no: 'CT-ID-500TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '1000 TR', model_no: 'CT-ID-1000TR', manufacturer: 'Baltimore Aircoil' },
      { rating: '2000 TR', model_no: 'CT-ID-2000TR', manufacturer: 'Baltimore Aircoil' }
    ]
  },
  {
    name: 'Air Handling Unit (AHU)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Air handling units for air conditioning and ventilation',
    capacities: [
      { rating: '2000 CFM (5 TR)', model_no: 'AHU-2000CFM', manufacturer: 'Trane' },
      { rating: '5000 CFM (12.5 TR)', model_no: 'AHU-5000CFM', manufacturer: 'Trane' },
      { rating: '10000 CFM (25 TR)', model_no: 'AHU-10000CFM', manufacturer: 'Trane' },
      { rating: '20000 CFM (50 TR)', model_no: 'AHU-20000CFM', manufacturer: 'Trane' },
      { rating: '40000 CFM (100 TR)', model_no: 'AHU-40000CFM', manufacturer: 'Trane' }
    ]
  },
  {
    name: 'Fan Coil Unit (FCU)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Fan coil units for local air conditioning',
    capacities: [
      { rating: '0.5 TR', model_no: 'FCU-0.5TR', manufacturer: 'Carrier' },
      { rating: '1 TR', model_no: 'FCU-1TR', manufacturer: 'Carrier' },
      { rating: '1.5 TR', model_no: 'FCU-1.5TR', manufacturer: 'Carrier' },
      { rating: '2 TR', model_no: 'FCU-2TR', manufacturer: 'Carrier' },
      { rating: '3 TR', model_no: 'FCU-3TR', manufacturer: 'Carrier' },
      { rating: '4 TR', model_no: 'FCU-4TR', manufacturer: 'Carrier' },
      { rating: '5 TR', model_no: 'FCU-5TR', manufacturer: 'Carrier' }
    ]
  },
  {
    name: 'Plate Heat Exchanger',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Plate heat exchangers for heat transfer in HVAC systems',
    capacities: [
      { rating: '10 TR', model_no: 'PHE-10TR', manufacturer: 'Alfa Laval' },
      { rating: '50 TR', model_no: 'PHE-50TR', manufacturer: 'Alfa Laval' },
      { rating: '100 TR', model_no: 'PHE-100TR', manufacturer: 'Alfa Laval' },
      { rating: '250 TR', model_no: 'PHE-250TR', manufacturer: 'Alfa Laval' },
      { rating: '500 TR', model_no: 'PHE-500TR', manufacturer: 'Alfa Laval' }
    ]
  },
  {
    name: 'Expansion Tank',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Expansion tanks for thermal expansion in chilled water systems',
    capacities: [
      { rating: '100 liters', model_no: 'ET-100L', manufacturer: 'Armstrong' },
      { rating: '250 liters', model_no: 'ET-250L', manufacturer: 'Armstrong' },
      { rating: '500 liters', model_no: 'ET-500L', manufacturer: 'Armstrong' },
      { rating: '1000 liters', model_no: 'ET-1000L', manufacturer: 'Armstrong' },
      { rating: '2000 liters', model_no: 'ET-2000L', manufacturer: 'Armstrong' },
      { rating: '5000 liters', model_no: 'ET-5000L', manufacturer: 'Armstrong' }
    ]
  },
  {
    name: 'Chemical Dosing Unit',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Chemical dosing units for water treatment in HVAC systems',
    capacities: [
      { rating: '1 LPH pump with 50L tank', model_no: 'CDU-1LPH-50L', manufacturer: 'Grundfos' },
      { rating: '3 LPH pump with 100L tank', model_no: 'CDU-3LPH-100L', manufacturer: 'Grundfos' },
      { rating: '5 LPH pump with 200L tank', model_no: 'CDU-5LPH-200L', manufacturer: 'Grundfos' }
    ]
  },
  {
    name: 'Control Valves / Y-Strainers / Balancing Valves',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Control valves, Y-strainers, and balancing valves for chilled water systems',
    capacities: [
      { rating: '25 mm', model_no: 'CV-25MM', manufacturer: 'Belimo' },
      { rating: '50 mm', model_no: 'CV-50MM', manufacturer: 'Belimo' },
      { rating: '80 mm', model_no: 'CV-80MM', manufacturer: 'Belimo' },
      { rating: '100 mm', model_no: 'CV-100MM', manufacturer: 'Belimo' },
      { rating: '150 mm', model_no: 'CV-150MM', manufacturer: 'Belimo' },
      { rating: '200 mm', model_no: 'CV-200MM', manufacturer: 'Belimo' },
      { rating: '250 mm', model_no: 'CV-250MM', manufacturer: 'Belimo' },
      { rating: '300 mm', model_no: 'CV-300MM', manufacturer: 'Belimo' }
    ]
  }
];

async function seedHVACChilledWaterProducts() {
  try {
    console.log('🌱 Starting HVAC Chilled Water System Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get HVAC discipline and Chilled Water System subcategory
    const hvacDiscipline = await EngineeringDiscipline.findOne({ name: 'HVAC' });
    if (!hvacDiscipline) {
      console.error('❌ HVAC discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const chilledWaterSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'CHILLED WATER SYSTEM', 
      discipline_id: hvacDiscipline._id 
    });
    if (!chilledWaterSubCategory) {
      console.error('❌ Chilled Water System subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found HVAC discipline: ${hvacDiscipline.name}`);
    console.log(`✅ Found Chilled Water System subcategory: ${chilledWaterSubCategory.name}`);

    // Clear existing chilled water products and capacities
    await Product.deleteMany({ sub_category_id: chilledWaterSubCategory._id });
    console.log('🧹 Cleared existing chilled water products');

    // Insert products and their capacities
    console.log('📝 Inserting HVAC Chilled Water System Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of hvacChilledWaterProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: chilledWaterSubCategory._id,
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
    console.log(`📁 Subcategory: ${chilledWaterSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: chilledWaterSubCategory._id })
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

    console.log('\n🎉 HVAC Chilled Water System Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding HVAC chilled water products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedHVACChilledWaterProducts(); 