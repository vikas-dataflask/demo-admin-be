const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');
const ProductSpecification = require('./models/ProductSpecification');
const Manufacturer = require('./models/Manufacturer');
const Location = require('./models/Location');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mep_design');
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Test database structure and data flow
const testProductComparisonFlow = async () => {
  console.log('\n🔍 Testing Product Comparison Data Flow...\n');

  try {
    // 1. Check Engineering Disciplines
    console.log('📊 1. Engineering Disciplines:');
    const disciplines = await EngineeringDiscipline.find().sort({ name: 1 });
    console.log(`   Found ${disciplines.length} disciplines:`);
    disciplines.forEach(d => console.log(`   - ${d.name} (ID: ${d._id})`));

    // 2. Check Engineering SubCategories
    console.log('\n📊 2. Engineering SubCategories:');
    const subCategories = await EngineeringSubCategory.find()
      .populate('discipline_id')
      .sort({ name: 1 });
    console.log(`   Found ${subCategories.length} subcategories:`);
    subCategories.forEach(sc => {
      console.log(`   - ${sc.name} (Discipline: ${sc.discipline_id?.name || 'MISSING'})`);
    });

    // 3. Check Products
    console.log('\n📊 3. Products:');
    const products = await Product.find()
      .populate('discipline_id')
      .populate('sub_category_id')
      .sort({ name: 1 });
    console.log(`   Found ${products.length} products:`);
    products.forEach(p => {
      console.log(`   - ${p.name} (Discipline: ${p.discipline_id?.name || 'MISSING'}, SubCategory: ${p.sub_category_id?.name || 'MISSING'})`);
    });

    // 4. Check Product Capacities
    console.log('\n📊 4. Product Capacities:');
    const capacities = await ProductCapacity.find()
      .populate('product_id')
      .populate('discipline_id')
      .populate('sub_category_id')
      .sort({ capacity_value: 1 });
    console.log(`   Found ${capacities.length} capacities:`);
    capacities.forEach(c => {
      console.log(`   - ${c.capacity_value}${c.unit ? ` ${c.unit}` : ''} (Product: ${c.product_id?.name || 'MISSING'})`);
    });

    // 5. Check Manufacturers
    console.log('\n📊 5. Manufacturers:');
    const manufacturers = await Manufacturer.find().sort({ name: 1 });
    console.log(`   Found ${manufacturers.length} manufacturers:`);
    manufacturers.forEach(m => console.log(`   - ${m.name}`));

    // 6. Check Locations
    console.log('\n📊 6. Locations:');
    const locations = await Location.find().sort({ city: 1 });
    console.log(`   Found ${locations.length} locations:`);
    locations.forEach(l => console.log(`   - ${l.city}, ${l.state}, ${l.country}`));

    // 7. Check Product Specifications (the main data for comparison)
    console.log('\n📊 7. Product Specifications (Main Comparison Data):');
    const specifications = await ProductSpecification.find()
      .populate('disciplineId')
      .populate('subCategoryId')
      .populate('productId')
      .populate('manufacturerId')
      .populate('locationId')
      .populate('capacityId')
      .sort({ createdAt: -1 });

    console.log(`   Found ${specifications.length} specifications:`);
    
    if (specifications.length === 0) {
      console.log('   ⚠️  No product specifications found! This is why comparison shows no data.');
      console.log('   💡 Add data through ProductDataForm.jsx in admin panel');
    } else {
      specifications.forEach((spec, index) => {
        const hasValidRelationships = !!(spec.disciplineId && spec.subCategoryId && spec.productId && spec.manufacturerId && spec.capacityId && spec.locationId);
        
        console.log(`   ${index + 1}. ${spec.productId?.name || 'MISSING PRODUCT'} (${hasValidRelationships ? '✅' : '❌'} relationships)`);
        console.log(`      Discipline: ${spec.disciplineId?.name || 'MISSING'}`);
        console.log(`      SubCategory: ${spec.subCategoryId?.name || 'MISSING'}`);
        console.log(`      Manufacturer: ${spec.manufacturerId?.name || 'MISSING'}`);
        console.log(`      Capacity: ${spec.capacityId?.capacity_value || spec.capacityId?.rating || 'MISSING'}`);
        console.log(`      Location: ${spec.locationId ? `${spec.locationId.city}, ${spec.locationId.state}` : 'MISSING'}`);
        
        if (!hasValidRelationships) {
          console.log(`      ❌ Missing relationships - will be skipped in comparison`);
        }
      });
    }

    // 8. Test specific Electrical → Lighting flow
    console.log('\n📊 8. Testing Electrical → Lighting Flow:');
    const electricalDiscipline = await EngineeringDiscipline.findOne({ name: /electrical/i });
    if (electricalDiscipline) {
      console.log(`   ✅ Found Electrical discipline: ${electricalDiscipline.name}`);
      
      const lightingSubCategory = await EngineeringSubCategory.findOne({
        discipline_id: electricalDiscipline._id,
        name: /lighting/i
      });
      
      if (lightingSubCategory) {
        console.log(`   ✅ Found Lighting subcategory: ${lightingSubCategory.name}`);
        
        const lightingProducts = await Product.find({
          discipline_id: electricalDiscipline._id,
          sub_category_id: lightingSubCategory._id
        });
        
        console.log(`   ✅ Found ${lightingProducts.length} lighting products`);
        
        const lightingSpecs = await ProductSpecification.find({
          disciplineId: electricalDiscipline._id,
          subCategoryId: lightingSubCategory._id
        }).populate('productId').populate('manufacturerId').populate('capacityId');
        
        console.log(`   ✅ Found ${lightingSpecs.length} lighting specifications`);
        
        if (lightingSpecs.length === 0) {
          console.log('   ⚠️  No lighting specifications found - this is why Electrical → Lighting shows no data');
        }
      } else {
        console.log('   ❌ No Lighting subcategory found');
      }
    } else {
      console.log('   ❌ No Electrical discipline found');
    }

    // 9. Test API endpoints
    console.log('\n📊 9. Testing API Endpoints:');
    
    // Test comparison-data endpoint
    const comparisonData = await ProductSpecification.find()
      .populate('disciplineId')
      .populate('subCategoryId')
      .populate('productId')
      .populate('manufacturerId')
      .populate('locationId')
      .populate('capacityId')
      .sort({ createdAt: -1 });

    const validSpecs = comparisonData.filter(spec => 
      spec.disciplineId && spec.subCategoryId && spec.productId && 
      spec.manufacturerId && spec.capacityId && spec.locationId
    );

    console.log(`   Comparison data: ${validSpecs.length} valid specifications out of ${comparisonData.length} total`);

    // 10. Summary and recommendations
    console.log('\n📊 10. Summary and Recommendations:');
    console.log(`   Total Disciplines: ${disciplines.length}`);
    console.log(`   Total SubCategories: ${subCategories.length}`);
    console.log(`   Total Products: ${products.length}`);
    console.log(`   Total Capacities: ${capacities.length}`);
    console.log(`   Total Manufacturers: ${manufacturers.length}`);
    console.log(`   Total Locations: ${locations.length}`);
    console.log(`   Total Specifications: ${specifications.length}`);
    console.log(`   Valid Specifications: ${validSpecs.length}`);

    if (validSpecs.length === 0) {
      console.log('\n❌ ISSUE IDENTIFIED: No valid product specifications found!');
      console.log('   This is why the product comparison shows "No products found"');
      console.log('\n💡 SOLUTION:');
      console.log('   1. Open admin panel: http://localhost:3000');
      console.log('   2. Use ProductDataForm.jsx to add product specifications');
      console.log('   3. Ensure all relationships are properly set');
      console.log('   4. Refresh client panel to see the data');
    } else {
      console.log('\n✅ Data structure looks good!');
      console.log('   The issue might be in the client panel API calls or data transformation');
    }

  } catch (error) {
    console.error('❌ Error during testing:', error);
  }
};

// Run the test
const runTest = async () => {
  await connectDB();
  await testProductComparisonFlow();
  await mongoose.disconnect();
  console.log('\n✅ Test completed');
};

runTest(); 