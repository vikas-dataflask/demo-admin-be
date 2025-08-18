const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');

// Engineering Disciplines data
const disciplines = [
  {
    name: 'Electrical',
    description: 'Electrical engineering systems and components'
  },
  {
    name: 'HVAC',
    description: 'Heating, Ventilation, and Air Conditioning systems'
  },
  {
    name: 'Fire Fighting',
    description: 'Fire protection and safety systems'
  },
  {
    name: 'Plumbing',
    description: 'Water supply and drainage systems'
  }
];

// Engineering SubCategories data
const subcategories = [
  // Electrical
  {
    name: 'LIGHTING',
    discipline: 'Electrical',
    description: 'Lighting systems and fixtures'
  },
  {
    name: 'POWER',
    discipline: 'Electrical',
    description: 'Power distribution and electrical equipment'
  },
  {
    name: 'EQUIPMENT',
    discipline: 'Electrical',
    description: 'Electrical equipment and devices'
  },
  {
    name: 'CONTAINMENT',
    discipline: 'Electrical',
    description: 'Cable containment and management systems'
  },
  {
    name: 'EARTHING',
    discipline: 'Electrical',
    description: 'Earthing and grounding systems'
  },
  {
    name: 'FIRE DETECTION',
    discipline: 'Electrical',
    description: 'Fire detection and alarm systems'
  },

  // HVAC
  {
    name: 'CHILLED WATER SYSTEM',
    discipline: 'HVAC',
    description: 'Chilled water distribution and cooling systems'
  },
  {
    name: 'VRF / VRV',
    discipline: 'HVAC',
    description: 'Variable Refrigerant Flow systems'
  },
  {
    name: 'DIRECT EXPANSION',
    discipline: 'HVAC',
    description: 'Direct expansion cooling systems'
  },
  {
    name: 'VENTILATION',
    discipline: 'HVAC',
    description: 'Ventilation and air circulation systems'
  },

  // Fire Fighting
  {
    name: 'HYDRANT SYSTEM',
    discipline: 'Fire Fighting',
    description: 'Fire hydrant and water supply systems'
  },
  {
    name: 'SPRINKLER SYSTEM',
    discipline: 'Fire Fighting',
    description: 'Automatic sprinkler systems'
  },
  {
    name: 'FIRE EXTINGUISHER',
    discipline: 'Fire Fighting',
    description: 'Portable fire extinguishers and equipment'
  },

  // Plumbing
  {
    name: 'WATER SUPPLY',
    discipline: 'Plumbing',
    description: 'Water supply and distribution systems'
  },
  {
    name: 'DRAINAGE',
    discipline: 'Plumbing',
    description: 'Drainage and waste water systems'
  }
];

async function seedEngineeringHierarchy() {
  try {
    console.log('🌱 Starting Engineering Hierarchy Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await EngineeringDiscipline.deleteMany({});
    await EngineeringSubCategory.deleteMany({});
    console.log('🧹 Cleared existing engineering data');

    // Insert disciplines
    console.log('📝 Inserting Engineering Disciplines...');
    const createdDisciplines = await EngineeringDiscipline.insertMany(disciplines);
    console.log(`✅ Inserted ${createdDisciplines.length} disciplines`);

    // Create discipline name to ID mapping
    const disciplineMap = {};
    createdDisciplines.forEach(discipline => {
      disciplineMap[discipline.name] = discipline._id;
    });

    // Insert subcategories
    console.log('📝 Inserting Engineering SubCategories...');
    const subcategoriesToInsert = subcategories.map(sub => ({
      name: sub.name,
      discipline_id: disciplineMap[sub.discipline],
      description: sub.description
    }));

    const createdSubcategories = await EngineeringSubCategory.insertMany(subcategoriesToInsert);
    console.log(`✅ Inserted ${createdSubcategories.length} subcategories`);

    // Display results
    console.log('\n📊 Seeding Results:');
    console.log('==================');
    
    for (const discipline of createdDisciplines) {
      const disciplineSubcategories = createdSubcategories.filter(
        sub => sub.discipline_id.toString() === discipline._id.toString()
      );
      console.log(`\n🏗️  ${discipline.name}:`);
      console.log(`   Description: ${discipline.description}`);
      console.log(`   Subcategories: ${disciplineSubcategories.length}`);
      disciplineSubcategories.forEach(sub => {
        console.log(`   - ${sub.name}: ${sub.description}`);
      });
    }

    console.log('\n🎉 Engineering Hierarchy Seeding Completed Successfully!');
    console.log(`📈 Total Disciplines: ${createdDisciplines.length}`);
    console.log(`📈 Total SubCategories: ${createdSubcategories.length}`);

  } catch (error) {
    console.error('❌ Error seeding engineering hierarchy:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedEngineeringHierarchy(); 