require('dotenv').config();
const mongoose = require('mongoose');

// Import models
const BuildingCategory = require('./models/BuildingCategory');
const BuildingType = require('./models/BuildingType');

// Building Types data organized by category
const buildingTypesData = {
  'Residential Buildings': [
    'Individual House',
    'Apartment / Flat',
    'Villa / Bungalow',
    'Dormitory / Hostel',
    'Staff Quarters',
    'Serviced Apartment',
    'Housing Society'
  ],
  'Commercial Buildings': [
    'Office Building / IT Park',
    'Shopping Mall / Retail Store',
    'Hotel / Motel',
    'Restaurant / Food Court',
    'Bank / Financial Institution',
    'Convention Center',
    'Warehouse / Godown',
    'Cinema / Multiplex',
    'Petrol Pump / Fuel Station'
  ],
  'Healthcare Buildings': [
    'Hospital (General / Multi-specialty)',
    'Clinic / Dispensary',
    'Dental Hospital',
    'Diagnostic Center',
    'Veterinary Hospital',
    'Nursing Home'
  ],
  'Educational Buildings': [
    'Preschool / Kindergarten',
    'School (Primary / Secondary)',
    'College / University',
    'Coaching Institute',
    'Library',
    'Training Center'
  ],
  'Industrial Buildings': [
    'Light Manufacturing Unit',
    'Heavy Industry / Factory',
    'Power Plant / Utility Station',
    'Food Processing Unit',
    'Cold Storage / Warehouse',
    'Pharmaceutical Plant'
  ],
  'Government Buildings': [
    'Police Station',
    'Fire Station',
    'Court / Judiciary Building',
    'Post Office',
    'Municipal Office',
    'Passport Office',
    'Government Guest House'
  ],
  'Assembly & Recreational Buildings': [
    'Auditorium / Theater',
    'Sports Complex / Stadium',
    'Gym / Fitness Center',
    'Community Hall',
    'Religious Building (Temple, Church, Mosque)',
    'Museum / Art Gallery',
    'Zoo / Aquarium'
  ],
  'Transport-Related Buildings': [
    'Airport Terminal',
    'Railway Station',
    'Bus Terminal',
    'Metro Station',
    'Toll Plaza',
    'Parking Garage / Multilevel Parking'
  ],
  'Hospitality & Leisure': [
    'Resort',
    'Spa / Wellness Center',
    'Clubhouse / Lounge',
    'Amusement Park'
  ],
  'Research & Utility': [
    'Research Lab',
    'Data Center / Server Farm',
    'Pump Room',
    'STP / ETP Plant',
    'Substation'
  ]
};

async function seedBuildingTypes() {
  try {
    console.log('🏗️ Starting Building Types seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Fetch all building categories
    const categories = await BuildingCategory.find({});
    console.log(`📋 Found ${categories.length} building categories`);

    // Create a map of category names to their IDs
    const categoryMap = {};
    categories.forEach(category => {
      categoryMap[category.name] = category._id;
    });

    // Prepare building types for insertion
    const buildingTypesToInsert = [];
    let totalCount = 0;
    let skippedCount = 0;

    for (const [categoryName, buildingTypeNames] of Object.entries(buildingTypesData)) {
      const categoryId = categoryMap[categoryName];
      
      if (!categoryId) {
        console.log(`⚠️ Category not found: ${categoryName}`);
        continue;
      }

      console.log(`\n📂 Processing category: ${categoryName}`);
      
      for (const buildingTypeName of buildingTypeNames) {
        totalCount++;
        
        // Check if building type already exists
        const existingBuildingType = await BuildingType.findOne({ name: buildingTypeName });
        
        if (existingBuildingType) {
          console.log(`⏭️ Skipped (already exists): ${buildingTypeName}`);
          skippedCount++;
          continue;
        }

        buildingTypesToInsert.push({
          name: buildingTypeName,
          category_id: categoryId,
          description: `Building type for ${categoryName}`,
          createdAt: new Date(),
          updatedAt: new Date()
        });

        console.log(`➕ Added: ${buildingTypeName}`);
      }
    }

    // Insert building types in batch
    if (buildingTypesToInsert.length > 0) {
      const result = await BuildingType.insertMany(buildingTypesToInsert, { ordered: false });
      console.log(`\n✅ Successfully inserted ${result.length} building types`);
    } else {
      console.log('\nℹ️ No new building types to insert');
    }

    // Summary
    console.log('\n📊 Summary:');
    console.log(`Total building types processed: ${totalCount}`);
    console.log(`Skipped (already exist): ${skippedCount}`);
    console.log(`Newly inserted: ${buildingTypesToInsert.length}`);

    // Verify the results
    const totalBuildingTypes = await BuildingType.countDocuments();
    console.log(`\n📈 Total building types in database: ${totalBuildingTypes}`);

    // Show sample of inserted building types with their categories
    const sampleBuildingTypes = await BuildingType.find({})
      .populate('category_id', 'name')
      .limit(10);
    
    console.log('\n🔍 Sample building types with categories:');
    sampleBuildingTypes.forEach(bt => {
      console.log(`  - ${bt.name} (${bt.category_id.name})`);
    });

  } catch (error) {
    console.error('❌ Error seeding building types:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the seed function
seedBuildingTypes(); 