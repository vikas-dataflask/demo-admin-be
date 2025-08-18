const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Plumbing Drainage System products data structure
const plumbingDrainageProducts = [
  {
    name: 'Drainage Piping (uPVC / HDPE / CI / RCC)',
    mounting_type: 'concealed',
    application: 'indoor',
    description: 'Drainage piping systems for waste water and storm water disposal',
    capacities: [
      { rating: '75 mm – uPVC (IS 13592)', model_no: 'DP-75MM-UPVC', manufacturer: 'Astral' },
      { rating: '100 mm – uPVC / CI (horizontal branch)', model_no: 'DP-100MM-UPVC-CI', manufacturer: 'Astral' },
      { rating: '150 mm – uPVC / RCC (soil / waste / rain)', model_no: 'DP-150MM-UPVC-RCC', manufacturer: 'Astral' },
      { rating: '200 mm – HDPE / RCC', model_no: 'DP-200MM-HDPE-RCC', manufacturer: 'Astral' },
      { rating: '250 mm – RCC', model_no: 'DP-250MM-RCC', manufacturer: 'Astral' },
      { rating: '300 mm – RCC NP2/NP3', model_no: 'DP-300MM-RCC-NP2-3', manufacturer: 'Astral' },
      { rating: 'Joint Type: Push-fit / Solvent Weld / Rubber Ring', model_no: 'DP-JOINTS', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Floor Trap (Nahani Trap)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Floor traps for bathroom and kitchen drainage',
    capacities: [
      { rating: '75 mm dia inlet', model_no: 'FT-75MM-INLET', manufacturer: 'Astral' },
      { rating: '100 mm outlet', model_no: 'FT-100MM-OUTLET', manufacturer: 'Astral' },
      { rating: 'With or without jali', model_no: 'FT-JALI-OPTION', manufacturer: 'Astral' },
      { rating: 'SS/Brass/Plastic body', model_no: 'FT-SS-BRASS-PLASTIC', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Gully Trap',
    mounting_type: 'ground mounted',
    application: 'outdoor',
    description: 'Gully traps for surface water drainage',
    capacities: [
      { rating: '100 mm', model_no: 'GT-100MM', manufacturer: 'Astral' },
      { rating: 'Deep seal or shallow trap', model_no: 'GT-DEEP-SHALLOW', manufacturer: 'Astral' },
      { rating: 'With SS cover or frame', model_no: 'GT-SS-COVER-FRAME', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Inspection Chamber / Manhole',
    mounting_type: 'ground mounted',
    application: 'outdoor',
    description: 'Inspection chambers and manholes for drainage system maintenance',
    capacities: [
      { rating: '450 x 450 mm – 0.6 m depth', model_no: 'IC-450X450-0.6M', manufacturer: 'Custom' },
      { rating: '600 x 600 mm – 1.2 m depth', model_no: 'IC-600X600-1.2M', manufacturer: 'Custom' },
      { rating: '900 x 900 mm – 1.5–2.5 m depth', model_no: 'IC-900X900-1.5-2.5M', manufacturer: 'Custom' },
      { rating: 'Precast RCC or brick masonry', model_no: 'IC-PRECAST-BRICK', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Cleanout Plug / Rodding Eye',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Cleanout plugs and rodding eyes for drainage system maintenance',
    capacities: [
      { rating: '75 mm', model_no: 'CP-75MM', manufacturer: 'Astral' },
      { rating: '100 mm', model_no: 'CP-100MM', manufacturer: 'Astral' },
      { rating: 'Brass / Cast Iron / UPVC', model_no: 'CP-BRASS-CI-UPVC', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Vent Cowl / Air Vent Pipe Cap',
    mounting_type: 'roof mounted',
    application: 'outdoor',
    description: 'Vent cowls and air vent pipe caps for drainage ventilation',
    capacities: [
      { rating: '75 mm', model_no: 'VC-75MM', manufacturer: 'Astral' },
      { rating: '100 mm', model_no: 'VC-100MM', manufacturer: 'Astral' },
      { rating: 'Aluminum / PVC / CI', model_no: 'VC-AL-PVC-CI', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Grease Trap / Interceptor',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Grease traps and interceptors for kitchen and commercial F&B drainage',
    capacities: [
      { rating: '20 L/min', model_no: 'GT-20LPM', manufacturer: 'Custom' },
      { rating: '50 L/min', model_no: 'GT-50LPM', manufacturer: 'Custom' },
      { rating: '100 L/min', model_no: 'GT-100LPM', manufacturer: 'Custom' },
      { rating: 'For kitchen / commercial F&B use', model_no: 'GT-KITCHEN-COMMERCIAL', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Rainwater Down Take Pipes',
    mounting_type: 'wall mounted',
    application: 'outdoor',
    description: 'Rainwater down take pipes for roof drainage',
    capacities: [
      { rating: '75 mm – uPVC', model_no: 'RDP-75MM-UPVC', manufacturer: 'Astral' },
      { rating: '110 mm – uPVC', model_no: 'RDP-110MM-UPVC', manufacturer: 'Astral' },
      { rating: '150 mm – HDPE / CI', model_no: 'RDP-150MM-HDPE-CI', manufacturer: 'Astral' },
      { rating: '200 mm – RCC / PVC', model_no: 'RDP-200MM-RCC-PVC', manufacturer: 'Astral' }
    ]
  },
  {
    name: 'Rainwater Harvesting Filters',
    mounting_type: 'inline',
    application: 'outdoor',
    description: 'Rainwater harvesting filters for storm water treatment',
    capacities: [
      { rating: 'Inline Filter – 2" / 3" / 4"', model_no: 'RHF-INLINE-2-4', manufacturer: 'Custom' },
      { rating: 'Chamber Filter – 500 LPH, 1000 LPH, 2000 LPH', model_no: 'RHF-CHAMBER-500-2000', manufacturer: 'Custom' }
    ]
  },
  {
    name: 'Drainage Pumps (For Basement Sumps / STPs)',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Drainage pumps for basement sumps and sewage treatment plants',
    capacities: [
      { rating: '0.5 HP – 500 LPH', model_no: 'DP-0.5HP-500LPH', manufacturer: 'Kirloskar' },
      { rating: '1 HP – 1000 LPH', model_no: 'DP-1HP-1000LPH', manufacturer: 'Kirloskar' },
      { rating: '2 HP – 2000 LPH', model_no: 'DP-2HP-2000LPH', manufacturer: 'Kirloskar' },
      { rating: 'Submersible / non-clog / automatic float type', model_no: 'DP-SUBMERSIBLE-NONCLOG', manufacturer: 'Kirloskar' }
    ]
  }
];

async function seedPlumbingDrainageProducts() {
  try {
    console.log('🌱 Starting Plumbing Drainage Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Plumbing discipline and Drainage System subcategory
    const plumbingDiscipline = await EngineeringDiscipline.findOne({ name: 'Plumbing' });
    if (!plumbingDiscipline) {
      console.error('❌ Plumbing discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const drainageSystemSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'DRAINAGE', 
      discipline_id: plumbingDiscipline._id 
    });
    if (!drainageSystemSubCategory) {
      console.error('❌ Drainage System subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Plumbing discipline: ${plumbingDiscipline.name}`);
    console.log(`✅ Found Drainage System subcategory: ${drainageSystemSubCategory.name}`);

    // Clear existing drainage system products and capacities
    await Product.deleteMany({ sub_category_id: drainageSystemSubCategory._id });
    console.log('🧹 Cleared existing drainage system products');

    // Insert products and their capacities
    console.log('📝 Inserting Plumbing Drainage Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of plumbingDrainageProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: drainageSystemSubCategory._id,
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
    console.log(`📁 Subcategory: ${drainageSystemSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: drainageSystemSubCategory._id })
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

    console.log('\n🎉 Plumbing Drainage Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding Plumbing drainage products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedPlumbingDrainageProducts(); 