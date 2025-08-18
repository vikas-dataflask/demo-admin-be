const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Fire Fighting Hydrant System products data structure
const fireFightingHydrantProducts = [
  {
    name: 'Fire Hydrant Valve (Landing Valve)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Fire hydrant landing valves for fire suppression systems',
    capacities: [
      { rating: '63 mm (IS:5290 Type A)', model_no: 'FHV-63A', manufacturer: 'Reliance' },
      { rating: '63 mm (IS:5290 Type B)', model_no: 'FHV-63B', manufacturer: 'Reliance' },
      { rating: '63 mm Double Outlet', model_no: 'FHV-63DO', manufacturer: 'Reliance' },
      { rating: 'Pressure Rating: 7 bar', model_no: 'FHV-7BAR', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Fire Hose Reel',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Fire hose reels for manual fire fighting',
    capacities: [
      { rating: '19 mm x 30 m', model_no: 'FHR-19X30', manufacturer: 'Reliance' },
      { rating: '25 mm x 30 m', model_no: 'FHR-25X30', manufacturer: 'Reliance' },
      { rating: 'Swing-type / Wall-mounted', model_no: 'FHR-SWING', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Fire Hose Pipe (RRL Hose)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Reinforced rubber lined fire hoses',
    capacities: [
      { rating: '63 mm x 15 m', model_no: 'FHP-63X15', manufacturer: 'Reliance' },
      { rating: '63 mm x 30 m', model_no: 'FHP-63X30', manufacturer: 'Reliance' },
      { rating: 'RRL Type-A / Type-B', model_no: 'FHP-RRL-AB', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Hose Box / Cabinet',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Fire hose storage cabinets and boxes',
    capacities: [
      { rating: 'Single Door', model_no: 'HBC-SD', manufacturer: 'Reliance' },
      { rating: 'Double Door', model_no: 'HBC-DD', manufacturer: 'Reliance' },
      { rating: 'Material: MS, FRP, SS', model_no: 'HBC-MULTI', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Branch Pipe with Nozzle',
    mounting_type: 'handheld',
    application: 'indoor',
    description: 'Fire fighting branch pipes with nozzles',
    capacities: [
      { rating: '20 mm', model_no: 'BPN-20', manufacturer: 'Reliance' },
      { rating: '25 mm', model_no: 'BPN-25', manufacturer: 'Reliance' },
      { rating: 'Triple-purpose Nozzle', model_no: 'BPN-TRIPLE', manufacturer: 'Reliance' },
      { rating: 'Short Branch GM / SS', model_no: 'BPN-SHORT', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Fire Pumps (Main Electric Pump)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Main electric fire pumps for hydrant systems',
    capacities: [
      { rating: '2280 LPM – 60 m head', model_no: 'FP-2280LPM-60M', manufacturer: 'Kirloskar' },
      { rating: '2850 LPM – 75 HP', model_no: 'FP-2850LPM-75HP', manufacturer: 'Kirloskar' },
      { rating: '3000 LPM – 100 HP', model_no: 'FP-3000LPM-100HP', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Jockey Pump',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Jockey pumps for maintaining system pressure',
    capacities: [
      { rating: '180 LPM – 3 HP', model_no: 'JP-180LPM-3HP', manufacturer: 'Kirloskar' },
      { rating: '250 LPM – 5 HP', model_no: 'JP-250LPM-5HP', manufacturer: 'Kirloskar' },
      { rating: '300 LPM – 7.5 HP', model_no: 'JP-300LPM-7.5HP', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Diesel Engine Pump',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Diesel engine driven fire pumps',
    capacities: [
      { rating: '2850 LPM – 75 HP', model_no: 'DEP-2850LPM-75HP', manufacturer: 'Kirloskar' },
      { rating: '3000 LPM – 100 HP', model_no: 'DEP-3000LPM-100HP', manufacturer: 'Kirloskar' },
      { rating: 'With fuel tank & batteries', model_no: 'DEP-FUEL-BAT', manufacturer: 'Kirloskar' }
    ]
  },
  {
    name: 'Fire Water Storage Tank',
    mounting_type: 'ground mounted',
    application: 'outdoor',
    description: 'Fire water storage tanks for hydrant systems',
    capacities: [
      { rating: '50,000 liters', model_no: 'FWST-50KL', manufacturer: 'Custom' },
      { rating: '100,000 liters', model_no: 'FWST-100KL', manufacturer: 'Custom' },
      { rating: '150,000 liters', model_no: 'FWST-150KL', manufacturer: 'Custom' },
      { rating: '200,000 liters', model_no: 'FWST-200KL', manufacturer: 'Custom' },
      { rating: '300,000 liters', model_no: 'FWST-300KL', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Breeching Inlet (Fire Brigade Inlet)',
    mounting_type: 'wall mounted',
    application: 'outdoor',
    description: 'Fire brigade connection inlets',
    capacities: [
      { rating: '4-way Inlet – 63 mm', model_no: 'BI-4WAY-63', manufacturer: 'Reliance' },
      { rating: '6-way Inlet – 63 mm', model_no: 'BI-6WAY-63', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Valves (Gate / NRV / Butterfly)',
    mounting_type: 'inline',
    application: 'indoor',
    description: 'Control valves for fire hydrant systems',
    capacities: [
      { rating: '50 mm', model_no: 'VALVE-50', manufacturer: 'L&T' },
      { rating: '80 mm', model_no: 'VALVE-80', manufacturer: 'L&T' },
      { rating: '100 mm', model_no: 'VALVE-100', manufacturer: 'L&T' },
      { rating: '150 mm', model_no: 'VALVE-150', manufacturer: 'L&T' },
      { rating: '200 mm', model_no: 'VALVE-200', manufacturer: 'L&T' }
    ]
  },
  {
    name: 'Pressure Switch / Pressure Gauge',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Pressure monitoring devices for fire systems',
    capacities: [
      { rating: 'Pressure Gauge: 0–16 kg/cm²', model_no: 'PG-0-16', manufacturer: 'Wika' },
      { rating: 'Pressure Switch: 2.5–6.5 kg/cm²', model_no: 'PS-2.5-6.5', manufacturer: 'Wika' }
    ]
  },
  {
    name: 'Piping (MS Class B/C)',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Mild steel piping for fire hydrant systems',
    capacities: [
      { rating: '80 mm', model_no: 'PIPE-80', manufacturer: 'Tata Steel' },
      { rating: '100 mm', model_no: 'PIPE-100', manufacturer: 'Tata Steel' },
      { rating: '150 mm', model_no: 'PIPE-150', manufacturer: 'Tata Steel' }
    ]
  }
];

async function seedFireFightingHydrantProducts() {
  try {
    console.log('🌱 Starting Fire Fighting Hydrant Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Fire Fighting discipline and Hydrant System subcategory
    const fireFightingDiscipline = await EngineeringDiscipline.findOne({ name: 'Fire Fighting' });
    if (!fireFightingDiscipline) {
      console.error('❌ Fire Fighting discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const hydrantSystemSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'HYDRANT SYSTEM', 
      discipline_id: fireFightingDiscipline._id 
    });
    if (!hydrantSystemSubCategory) {
      console.error('❌ Hydrant System subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Fire Fighting discipline: ${fireFightingDiscipline.name}`);
    console.log(`✅ Found Hydrant System subcategory: ${hydrantSystemSubCategory.name}`);

    // Clear existing hydrant system products and capacities
    await Product.deleteMany({ sub_category_id: hydrantSystemSubCategory._id });
    console.log('🧹 Cleared existing hydrant system products');

    // Insert products and their capacities
    console.log('📝 Inserting Fire Fighting Hydrant Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of fireFightingHydrantProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: hydrantSystemSubCategory._id,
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
    console.log(`📁 Subcategory: ${hydrantSystemSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: hydrantSystemSubCategory._id })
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

    console.log('\n🎉 Fire Fighting Hydrant Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding Fire Fighting hydrant products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedFireFightingHydrantProducts(); 