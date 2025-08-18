const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const Product = require('./models/Product');
const ProductCapacity = require('./models/ProductCapacity');

// Fire Fighting Fire Extinguisher products data structure
const fireFightingExtinguisherProducts = [
  {
    name: 'ABC Type Fire Extinguisher (Dry Powder)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Multi-purpose dry powder extinguishers for Class A, B, C fires',
    capacities: [
      { rating: '1 kg – ISI Marked', model_no: 'ABC-1KG-ISI', manufacturer: 'Reliance' },
      { rating: '2 kg – ISI Marked', model_no: 'ABC-2KG-ISI', manufacturer: 'Reliance' },
      { rating: '4 kg – ISI Marked', model_no: 'ABC-4KG-ISI', manufacturer: 'Reliance' },
      { rating: '6 kg – ISI Marked', model_no: 'ABC-6KG-ISI', manufacturer: 'Reliance' },
      { rating: '9 kg – ISI Marked', model_no: 'ABC-9KG-ISI', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'CO₂ Type Fire Extinguisher',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Carbon dioxide extinguishers for Class B and electrical fires',
    capacities: [
      { rating: '2 kg – 2A:10B', model_no: 'CO2-2KG-2A10B', manufacturer: 'Reliance' },
      { rating: '3 kg – 2A:20B', model_no: 'CO2-3KG-2A20B', manufacturer: 'Reliance' },
      { rating: '4.5 kg – 4A:30B', model_no: 'CO2-4.5KG-4A30B', manufacturer: 'Reliance' },
      { rating: '6.5 kg – 6A:40B', model_no: 'CO2-6.5KG-6A40B', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Water CO₂ Type Fire Extinguisher (Stored Pressure)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Water-based extinguishers with stored pressure for Class A fires',
    capacities: [
      { rating: '9 liters – 3A rating', model_no: 'WATER-9L-3A', manufacturer: 'Reliance' },
      { rating: '50 liters (trolley-mounted) – for industrial', model_no: 'WATER-50L-TROLLEY', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Foam Type Fire Extinguisher (AFFF – Aqueous Film Forming Foam)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'AFFF foam extinguishers for Class A and B fires',
    capacities: [
      { rating: '9 liters (stored pressure)', model_no: 'FOAM-9L-SP', manufacturer: 'Reliance' },
      { rating: '50 liters (trolley-mounted)', model_no: 'FOAM-50L-TROLLEY', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Clean Agent Type Fire Extinguisher (HFC-227ea / FE-36)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Clean agent extinguishers for sensitive electronic equipment',
    capacities: [
      { rating: '2 kg', model_no: 'CLEAN-2KG', manufacturer: 'Reliance' },
      { rating: '4 kg', model_no: 'CLEAN-4KG', manufacturer: 'Reliance' },
      { rating: '6 kg', model_no: 'CLEAN-6KG', manufacturer: 'Reliance' },
      { rating: '10 kg', model_no: 'CLEAN-10KG', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Class D Powder Extinguisher (for metal fires)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Specialized powder extinguishers for Class D metal fires',
    capacities: [
      { rating: '5 kg', model_no: 'CLASS-D-5KG', manufacturer: 'Reliance' },
      { rating: '10 kg', model_no: 'CLASS-D-10KG', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'K-Class Wet Chemical Extinguisher (for kitchen fires)',
    mounting_type: 'wall mounted',
    application: 'indoor',
    description: 'Wet chemical extinguishers for Class K kitchen fires',
    capacities: [
      { rating: '6 liters', model_no: 'K-CLASS-6L', manufacturer: 'Reliance' },
      { rating: '9 liters', model_no: 'K-CLASS-9L', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Modular Type Fire Extinguisher (Ceiling Mounted)',
    mounting_type: 'ceiling mounted',
    application: 'indoor',
    description: 'Automatic ceiling-mounted extinguishers for specialized applications',
    capacities: [
      { rating: '5 kg – automatic release (heat sensitive)', model_no: 'MODULAR-5KG-AUTO', manufacturer: 'Reliance' },
      { rating: '10 kg – server rooms / transformer rooms', model_no: 'MODULAR-10KG-SERVER', manufacturer: 'Reliance' }
    ]
  },
  {
    name: 'Fire Extinguisher Trolley',
    mounting_type: 'floor mounted',
    application: 'indoor',
    description: 'Mobile trolleys for large capacity extinguishers',
    capacities: [
      { rating: 'Compatible with 25 kg, 50 kg units', model_no: 'TROLLEY-25-50KG', manufacturer: 'Reliance' },
      { rating: '2-wheel, heavy-duty steel frame', model_no: 'TROLLEY-2WHEEL', manufacturer: 'Reliance' }
    ]
  }
];

async function seedFireFightingExtinguisherProducts() {
  try {
    console.log('🌱 Starting Fire Fighting Extinguisher Products Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get Fire Fighting discipline and Fire Extinguisher subcategory
    const fireFightingDiscipline = await EngineeringDiscipline.findOne({ name: 'Fire Fighting' });
    if (!fireFightingDiscipline) {
      console.error('❌ Fire Fighting discipline not found. Please run engineering hierarchy seeding first.');
      return;
    }

    const fireExtinguisherSubCategory = await EngineeringSubCategory.findOne({ 
      name: 'FIRE EXTINGUISHER', 
      discipline_id: fireFightingDiscipline._id 
    });
    if (!fireExtinguisherSubCategory) {
      console.error('❌ Fire Extinguisher subcategory not found. Please run engineering hierarchy seeding first.');
      return;
    }

    console.log(`✅ Found Fire Fighting discipline: ${fireFightingDiscipline.name}`);
    console.log(`✅ Found Fire Extinguisher subcategory: ${fireExtinguisherSubCategory.name}`);

    // Clear existing fire extinguisher products and capacities
    await Product.deleteMany({ sub_category_id: fireExtinguisherSubCategory._id });
    console.log('🧹 Cleared existing fire extinguisher products');

    // Insert products and their capacities
    console.log('📝 Inserting Fire Fighting Extinguisher Products and Capacities...');
    let totalProducts = 0;
    let totalCapacities = 0;

    for (const productData of fireFightingExtinguisherProducts) {
      // Create product
      const product = await Product.create({
        name: productData.name,
        sub_category_id: fireExtinguisherSubCategory._id,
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
    console.log(`📁 Subcategory: ${fireExtinguisherSubCategory.name}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`⚡ Total Capacities: ${totalCapacities}`);

    // Show sample data
    console.log('\n📋 Sample Products:');
    const sampleProducts = await Product.find({ sub_category_id: fireExtinguisherSubCategory._id })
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

    console.log('\n🎉 Fire Fighting Extinguisher Products Seeding Completed Successfully!');

  } catch (error) {
    console.error('❌ Error seeding Fire Fighting extinguisher products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedFireFightingExtinguisherProducts(); 