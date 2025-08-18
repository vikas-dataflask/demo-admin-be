require('dotenv').config();
const mongoose = require('mongoose');

// Import models
const BuildingType = require('./models/BuildingType');

async function cleanupOldBuildingTypes() {
  try {
    console.log('🧹 Starting cleanup of old building types...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Find building types with null category_id
    const oldBuildingTypes = await BuildingType.find({ category_id: null });
    console.log(`🔍 Found ${oldBuildingTypes.length} building types with null category_id`);

    if (oldBuildingTypes.length > 0) {
      console.log('\n🗑️ Old building types to be removed:');
      oldBuildingTypes.forEach(bt => {
        console.log(`  - ${bt.name}`);
      });

      // Remove building types with null category_id
      const deleteResult = await BuildingType.deleteMany({ category_id: null });
      console.log(`\n✅ Removed ${deleteResult.deletedCount} old building types`);
    } else {
      console.log('\n✅ No old building types found to clean up');
    }

    // Final count
    const totalBuildingTypes = await BuildingType.countDocuments();
    console.log(`\n📈 Total building types in database: ${totalBuildingTypes}`);

    // Show sample of remaining building types
    const sampleBuildingTypes = await BuildingType.find({})
      .populate('category_id', 'name')
      .limit(5);
    
    console.log('\n🔍 Sample of remaining building types:');
    sampleBuildingTypes.forEach(bt => {
      console.log(`  - ${bt.name} (${bt.category_id.name})`);
    });

  } catch (error) {
    console.error('❌ Error during cleanup:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the cleanup function
cleanupOldBuildingTypes(); 