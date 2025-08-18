const mongoose = require('mongoose');
const EngineeringCalculation = require('../models/EngineeringCalculation');

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mep-design-app';

async function migrateEngineeringCalculationType() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully');

    // Find all engineering calculations that don't have the engineeringCalculationType field
    const calculations = await EngineeringCalculation.find({
      engineeringCalculationType: { $exists: false }
    });

    console.log(`Found ${calculations.length} calculations to update`);

    if (calculations.length > 0) {
      // Update all calculations to have the default value 'Building'
      const result = await EngineeringCalculation.updateMany(
        { engineeringCalculationType: { $exists: false } },
        { $set: { engineeringCalculationType: 'Building' } }
      );

      console.log(`Updated ${result.modifiedCount} calculations with default engineeringCalculationType: 'Building'`);
    } else {
      console.log('No calculations need to be updated');
    }

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the migration if this file is executed directly
if (require.main === module) {
  migrateEngineeringCalculationType();
}

module.exports = migrateEngineeringCalculationType; 