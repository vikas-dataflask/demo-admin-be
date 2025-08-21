const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const EngineeringDiscipline = require('./models/EngineeringDiscipline');
const EngineeringSubCategory = require('./models/EngineeringSubCategory');
const EngineeringCalculation = require('./models/EngineeringCalculation');

// Engineering Calculations data structure
const calculationsData = {
  'Electrical': {
    'LIGHTING': [
      { name: 'DIALUX', description: 'DIALUX lighting calculation and design' },
      { name: 'DB DETAIL', description: 'Distribution board detailed design' },
      { name: 'CIRCUITING', description: 'Electrical circuit design and layout' }
    ],
    'POWER': [
      { name: 'POWER REQUIREMENT', description: 'Power requirement calculation' },
      { name: 'DB DETAIL', description: 'Distribution board detailed design' },
      { name: 'CIRCUITING', description: 'Electrical circuit design and layout' }
    ],
    'EQUIPMENT': [
      { name: 'BREAKER SIZING', description: 'Circuit breaker sizing calculation' }
    ],
    'CONTAINMENT': [
      { name: 'CABLE SIZING', description: 'Cable sizing calculation' },
      { name: 'CABLE TRAY SIZING', description: 'Cable tray sizing calculation' }
    ],
    'EARTHING': [
      { name: 'EARTHMAT SIZING', description: 'Earth mat sizing calculation' },
      { name: 'EARTH STRIP', description: 'Earth strip sizing calculation' },
      { name: 'LIGHTNING PROTECTION', description: 'Lightning protection system design' }
    ],
    'FIRE DETECTION': [
      { name: 'DETECTOR DISTRIBUTION', description: 'Fire detector distribution calculation' },
      { name: 'LOOPING', description: 'Fire detection loop design' }
    ]
  },
  'HVAC': {
    'CHILLED WATER SYSTEM': [
      { name: 'HEAT LOAD', description: 'Heat load calculation for chilled water system' },
      { name: 'AHU PRESSURE DROP', description: 'Air handling unit pressure drop calculation' },
      { name: 'CHILLER PRESSURE DROP', description: 'Chiller pressure drop calculation' },
      { name: 'CONDENSER PRESSURE DROP', description: 'Condenser pressure drop calculation' }
    ],
    'VRF / VRV': [
      { name: 'HEAT LOAD', description: 'Heat load calculation for VRF/VRV system' },
      { name: 'PIPE SIZING', description: 'VRF/VRV pipe sizing calculation' }
    ],
    'DIRECT EXPANSION': [
      { name: 'HEAT LOAD', description: 'Heat load calculation for direct expansion system' },
      { name: 'PIPE SIZING', description: 'Direct expansion pipe sizing calculation' }
    ],
    'VENTILATION': [
      { name: 'VENTILATION', description: 'Ventilation system calculation' }
    ]
  },
  'Fire Fighting': {
    'HYDRANT SYSTEM': [
      { name: 'HEAD LOSS CALCULATION', description: 'Hydrant system head loss calculation' },
      { name: 'PUMP SIZING CALCULATION', description: 'Hydrant pump sizing calculation' }
    ],
    'SPRINKLER SYSTEM': [
      { name: 'HEAD LOSS CALCULATION', description: 'Sprinkler system head loss calculation' },
      { name: 'PUMP SIZING CALCULATION', description: 'Sprinkler pump sizing calculation' }
    ],
    'FIRE EXTINGUISHER': [
      { name: 'FIRE EXTINGUISHER', description: 'Fire extinguisher calculation and distribution' }
    ]
  },
  'Plumbing': {
    'WATER SUPPLY': [
      { name: 'WATER DEMAND', description: 'Water demand calculation' },
      { name: 'WATER SUPPLY PIPE SIZING', description: 'Water supply pipe sizing calculation' },
      { name: 'HEAD LOSS CALCULATION', description: 'Water supply head loss calculation' },
      { name: 'PUMP SIZING CALCULATION', description: 'Water supply pump sizing calculation' }
    ],
    'DRAINAGE': [
      { name: 'DRAINAGE PIPE SIZING', description: 'Drainage pipe sizing calculation' },
      { name: 'RAIN WATER DROPPING', description: 'Rain water dropping calculation' },
      { name: 'RWH SIZING', description: 'Rain water harvesting sizing calculation' }
    ]
  }
};

async function seedEngineeringCalculations() {
  try {
    console.log('🌱 Starting Engineering Calculations Seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing calculations
    await EngineeringCalculation.deleteMany({});
    console.log('🧹 Cleared existing engineering calculations');

    // Get existing disciplines and subcategories
    const disciplines = await EngineeringDiscipline.find();
    const subcategories = await EngineeringSubCategory.find().populate('discipline_id');

    // Create discipline and subcategory name to ID mappings
    const disciplineMap = {};
    const subcategoryMap = {};

    disciplines.forEach(discipline => {
      disciplineMap[discipline.name] = discipline._id;
    });

    subcategories.forEach(subcategory => {
      const key = `${subcategory.discipline_id.name}_${subcategory.name}`;
      subcategoryMap[key] = subcategory._id;
    });

    // Insert calculations
    console.log('📝 Inserting Engineering Calculations...');
    const calculationsToInsert = [];
    let totalCalculations = 0;

    for (const [disciplineName, subcategoriesData] of Object.entries(calculationsData)) {
      const disciplineId = disciplineMap[disciplineName];
      
      if (!disciplineId) {
        console.warn(`⚠️  Discipline not found: ${disciplineName}`);
        continue;
      }

      for (const [subcategoryName, calculations] of Object.entries(subcategoriesData)) {
        const subcategoryKey = `${disciplineName}_${subcategoryName}`;
        const subcategoryId = subcategoryMap[subcategoryKey];
        
        if (!subcategoryId) {
          console.warn(`⚠️  Subcategory not found: ${subcategoryKey}`);
          continue;
        }

        for (const calculation of calculations) {
          calculationsToInsert.push({
            name: calculation.name,
            sub_category_id: subcategoryId,
            discipline_id: disciplineId,
            description: calculation.description,
            calculation_code: calculation.name.replace(/\s+/g, '_').toUpperCase()
          });
          totalCalculations++;
        }
      }
    }

    if (calculationsToInsert.length > 0) {
      const createdCalculations = await EngineeringCalculation.insertMany(calculationsToInsert);
      console.log(`✅ Inserted ${createdCalculations.length} calculations`);
    }

    // Display results
    console.log('\n📊 Seeding Results:');
    console.log('==================');
    
    for (const discipline of disciplines) {
      const disciplineCalculations = await EngineeringCalculation.find({ discipline_id: discipline._id })
        .populate('sub_category_id')
        .populate('discipline_id');
      
      if (disciplineCalculations.length > 0) {
        console.log(`\n🏗️  ${discipline.name}:`);
        console.log(`   Description: ${discipline.description}`);
        console.log(`   Total Calculations: ${disciplineCalculations.length}`);
        
        // Group by subcategory
        const subcategoryGroups = {};
        disciplineCalculations.forEach(calc => {
          const subcategoryName = calc.sub_category_id.name;
          if (!subcategoryGroups[subcategoryName]) {
            subcategoryGroups[subcategoryName] = [];
          }
          subcategoryGroups[subcategoryName].push(calc);
        });
        
        for (const [subcategoryName, calculations] of Object.entries(subcategoryGroups)) {
          console.log(`   📁 ${subcategoryName}:`);
          calculations.forEach(calc => {
            console.log(`      - ${calc.name}: ${calc.description}`);
          });
        }
      }
    }

    console.log('\n🎉 Engineering Calculations Seeding Completed Successfully!');
    console.log(`📈 Total Calculations: ${totalCalculations}`);

  } catch (error) {
    console.error('❌ Error seeding engineering calculations:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedEngineeringCalculations(); 