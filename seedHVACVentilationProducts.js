const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// HVAC Ventilation products data structure
const hvacVentilationProducts = [
  {
    name: 'Fresh Air Fan (FAF)',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Fresh air fans for supply ventilation systems',
    capacities: [
      { rating: '500 CFM', model_no: 'FAF-500CFM', manufacturer: 'Greenheck' },
      { rating: '1000 CFM', model_no: 'FAF-1000CFM', manufacturer: 'Greenheck' },
      { rating: '2000 CFM', model_no: 'FAF-2000CFM', manufacturer: 'Greenheck' },
      { rating: '3000 CFM', model_no: 'FAF-3000CFM', manufacturer: 'Greenheck' },
      { rating: '5000 CFM', model_no: 'FAF-5000CFM', manufacturer: 'Greenheck' },
      { rating: '10000 CFM', model_no: 'FAF-10000CFM', manufacturer: 'Greenheck' }
    ]
  },
  {
    name: 'Exhaust Fan',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Exhaust fans for ventilation and air removal',
    capacities: [
      { rating: '300 CFM', model_no: 'EF-300CFM', manufacturer: 'Greenheck' },
      { rating: '600 CFM', model_no: 'EF-600CFM', manufacturer: 'Greenheck' },
      { rating: '1200 CFM', model_no: 'EF-1200CFM', manufacturer: 'Greenheck' },
      { rating: '2000 CFM', model_no: 'EF-2000CFM', manufacturer: 'Greenheck' },
      { rating: '5000 CFM', model_no: 'EF-5000CFM', manufacturer: 'Greenheck' },
      { rating: '10000 CFM', model_no: 'EF-10000CFM', manufacturer: 'Greenheck' }
    ]
  },
  {
    name: 'Jet Fan',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Jet fans for tunnel and large space ventilation',
    capacities: [
      { rating: '3000 CFM', model_no: 'JF-3000CFM', manufacturer: 'Systemair' },
      { rating: '6000 CFM', model_no: 'JF-6000CFM', manufacturer: 'Systemair' },
      { rating: '9000 CFM', model_no: 'JF-9000CFM', manufacturer: 'Systemair' },
      { rating: '12000 CFM', model_no: 'JF-12000CFM', manufacturer: 'Systemair' }
    ]
  },
  {
    name: 'Inline Fan',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Inline fans for ducted ventilation systems',
    capacities: [
      { rating: '250 CFM', model_no: 'IF-250CFM', manufacturer: 'Greenheck' },
      { rating: '500 CFM', model_no: 'IF-500CFM', manufacturer: 'Greenheck' },
      { rating: '1000 CFM', model_no: 'IF-1000CFM', manufacturer: 'Greenheck' },
      { rating: '1500 CFM', model_no: 'IF-1500CFM', manufacturer: 'Greenheck' },
      { rating: '3000 CFM', model_no: 'IF-3000CFM', manufacturer: 'Greenheck' }
    ]
  },
  {
    name: 'Air Washer (Evaporative Cooling Unit)',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Air washers for evaporative cooling and air treatment',
    capacities: [
      { rating: '3000 CFM', model_no: 'AW-3000CFM', manufacturer: 'Munters' },
      { rating: '5000 CFM', model_no: 'AW-5000CFM', manufacturer: 'Munters' },
      { rating: '10000 CFM', model_no: 'AW-10000CFM', manufacturer: 'Munters' },
      { rating: '15000 CFM', model_no: 'AW-15000CFM', manufacturer: 'Munters' },
      { rating: '20000 CFM', model_no: 'AW-20000CFM', manufacturer: 'Munters' },
      { rating: '30000 CFM', model_no: 'AW-30000CFM', manufacturer: 'Munters' }
    ]
  },
  {
    name: 'HRV / ERV (Heat / Energy Recovery Ventilator)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Heat and energy recovery ventilators for energy efficient ventilation',
    capacities: [
      { rating: '250 CFM', model_no: 'HRV-250CFM', manufacturer: 'RenewAire' },
      { rating: '500 CFM', model_no: 'HRV-500CFM', manufacturer: 'RenewAire' },
      { rating: '750 CFM', model_no: 'HRV-750CFM', manufacturer: 'RenewAire' },
      { rating: '1000 CFM', model_no: 'HRV-1000CFM', manufacturer: 'RenewAire' },
      { rating: '1500 CFM', model_no: 'HRV-1500CFM', manufacturer: 'RenewAire' }
    ]
  },
  {
    name: 'Ventilation Ducting',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Galvanized steel ducting for ventilation systems',
    capacities: [
      { rating: '100 mm x 100 mm', model_no: 'DUCT-100X100', manufacturer: 'Ductmate' },
      { rating: '300 mm x 150 mm', model_no: 'DUCT-300X150', manufacturer: 'Ductmate' },
      { rating: '450 mm x 300 mm', model_no: 'DUCT-450X300', manufacturer: 'Ductmate' },
      { rating: '600 mm x 300 mm', model_no: 'DUCT-600X300', manufacturer: 'Ductmate' },
      { rating: '900 mm x 450 mm', model_no: 'DUCT-900X450', manufacturer: 'Ductmate' }
    ]
  },
  {
    name: 'Grilles / Diffusers / Louvers',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Air distribution devices for ventilation systems',
    capacities: [
      { rating: '150 mm x 150 mm', model_no: 'GDL-150X150', manufacturer: 'Trox' },
      { rating: '300 mm x 300 mm', model_no: 'GDL-300X300', manufacturer: 'Trox' },
      { rating: '600 mm x 600 mm', model_no: 'GDL-600X600', manufacturer: 'Trox' },
      { rating: 'With VCD / Motorized Option', model_no: 'GDL-MOTORIZED', manufacturer: 'Trox' }
    ]
  },
  {
    name: 'Smoke Exhaust Fan (Fire-rated)',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Fire-rated smoke exhaust fans for emergency ventilation',
    capacities: [
      { rating: '5000 CFM', model_no: 'SEF-5000CFM', manufacturer: 'Greenheck' },
      { rating: '10000 CFM', model_no: 'SEF-10000CFM', manufacturer: 'Greenheck' },
      { rating: '15000 CFM', model_no: 'SEF-15000CFM', manufacturer: 'Greenheck' },
      { rating: '30000 CFM', model_no: 'SEF-30000CFM', manufacturer: 'Greenheck' }
    ]
  }
];

async function seedHVACVentilationProducts() {
  try {
    console.log('🌱 Starting HVAC Ventilation Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get HVAC discipline and Ventilation subcategory
    const hvacDiscipline = await EngineeringDiscipline.findOne({ name: 'HVAC' });
    if (!hvacDiscipline) {
      console.error('❌ HVAC discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const ventilationSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'VENTILATION', 
      discipline_id: hvacDiscipline._id 
    });
    if (!ventilationSubCategory) {
      console.error('❌ Ventilation subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found HVAC discipline: ${hvacDiscipline.name}`);
    console.log(`✅ Found Ventilation subcategory: ${ventilationSubCategory.name}`);

    // Clear existing ventilation products and capacities
    await Product.deleteMany({ sub_category_id: ventilationSubCategory._id });
    console.log('🧹 Cleared existing ventilation products');

    // Insert products and their capacities
    console.log('📝 Inserting HVAC Ventilation Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of hvacVentilationProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: ventilationSubCategory._id,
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
    console.log(`📁 Subcategory: ${ventilationSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: ventilationSubCategory._id })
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

    console.log('\n🎉 HVAC Ventilation Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding HVAC ventilation products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedHVACVentilationProducts(); 