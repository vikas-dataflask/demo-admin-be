const mongoose = require('mongoose');
const CalculationFieldTemplate = require('../models/CalculationFieldTemplate');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mep-design-app';

const sampleTemplates = [
  {
    discipline: 'Electrical',
    subCategory: 'Lighting',
    calculation: 'DIALUX',
    fields: [
      { label: 'Lux Level', name: 'luxLevel', type: 'number', unit: 'lux', required: true, min: 0 },
      { label: 'Mounting Height', name: 'mountingHeight', type: 'number', unit: 'm', required: false, min: 0 },
      { label: 'Room Area', name: 'roomArea', type: 'number', unit: 'sqm', required: true, min: 0 },
      { label: 'Ceiling Height', name: 'ceilingHeight', type: 'number', unit: 'm', required: true, min: 0 },
      { label: 'Working Plane Height', name: 'workingPlaneHeight', type: 'number', unit: 'm', required: true, min: 0 },
      { label: 'Maintenance Factor', name: 'maintenanceFactor', type: 'number', required: true, min: 0, max: 1, step: 0.01 },
      { label: 'Room Type', name: 'roomType', type: 'select', required: true, options: [
        { value: 'office', label: 'Office' },
        { value: 'meeting', label: 'Meeting Room' },
        { value: 'corridor', label: 'Corridor' },
        { value: 'staircase', label: 'Staircase' },
        { value: 'parking', label: 'Parking' }
      ]},
      { label: 'Notes', name: 'notes', type: 'textarea', required: false, placeholder: 'Additional notes...' }
    ]
  },
  {
    discipline: 'HVAC',
    subCategory: 'Heat Load',
    calculation: 'HEAT LOAD',
    fields: [
      { label: 'Room Temperature', name: 'roomTemperature', type: 'number', unit: '°C', required: true, min: 0 },
      { label: 'Outside Temperature', name: 'outsideTemperature', type: 'number', unit: '°C', required: true },
      { label: 'Room Volume', name: 'roomVolume', type: 'number', unit: 'm³', required: true, min: 0 },
      { label: 'Wall Area', name: 'wallArea', type: 'number', unit: 'm²', required: true, min: 0 },
      { label: 'Window Area', name: 'windowArea', type: 'number', unit: 'm²', required: false, min: 0 },
      { label: 'Occupancy', name: 'occupancy', type: 'number', unit: 'persons', required: true, min: 0 },
      { label: 'Equipment Load', name: 'equipmentLoad', type: 'number', unit: 'W', required: false, min: 0 },
      { label: 'Lighting Load', name: 'lightingLoad', type: 'number', unit: 'W', required: false, min: 0 },
      { label: 'Infiltration Rate', name: 'infiltrationRate', type: 'number', unit: 'ACH', required: true, min: 0 },
      { label: 'Building Type', name: 'buildingType', type: 'select', required: true, options: [
        { value: 'residential', label: 'Residential' },
        { value: 'commercial', label: 'Commercial' },
        { value: 'industrial', label: 'Industrial' },
        { value: 'healthcare', label: 'Healthcare' }
      ]}
    ]
  },
  {
    discipline: 'Electrical',
    subCategory: 'Cable Sizing',
    calculation: 'CABLE SIZING',
    fields: [
      { label: 'Load Current', name: 'loadCurrent', type: 'number', unit: 'A', required: true, min: 0 },
      { label: 'Voltage', name: 'voltage', type: 'number', unit: 'V', required: true, min: 0 },
      { label: 'Cable Length', name: 'cableLength', type: 'number', unit: 'm', required: true, min: 0 },
      { label: 'Installation Method', name: 'installationMethod', type: 'select', required: true, options: [
        { value: 'conduit', label: 'In Conduit' },
        { value: 'tray', label: 'In Cable Tray' },
        { value: 'direct', label: 'Direct Burial' },
        { value: 'air', label: 'In Air' }
      ]},
      { label: 'Ambient Temperature', name: 'ambientTemperature', type: 'number', unit: '°C', required: true, min: 0 },
      { label: 'Power Factor', name: 'powerFactor', type: 'number', required: true, min: 0, max: 1, step: 0.01 },
      { label: 'Cable Type', name: 'cableType', type: 'select', required: true, options: [
        { value: 'pvc', label: 'PVC Insulated' },
        { value: 'xlpe', label: 'XLPE Insulated' },
        { value: 'mineral', label: 'Mineral Insulated' }
      ]},
      { label: 'Number of Cables', name: 'numberOfCables', type: 'number', required: true, min: 1 }
    ]
  },
  {
    discipline: 'Plumbing',
    subCategory: 'Water Supply',
    calculation: 'WATER SUPPLY',
    fields: [
      { label: 'Number of Fixtures', name: 'numberOfFixtures', type: 'number', required: true, min: 0 },
      { label: 'Fixture Units', name: 'fixtureUnits', type: 'number', required: true, min: 0 },
      { label: 'Peak Flow Rate', name: 'peakFlowRate', type: 'number', unit: 'L/s', required: true, min: 0 },
      { label: 'Pipe Length', name: 'pipeLength', type: 'number', unit: 'm', required: true, min: 0 },
      { label: 'Elevation Difference', name: 'elevationDifference', type: 'number', unit: 'm', required: false },
      { label: 'Pipe Material', name: 'pipeMaterial', type: 'select', required: true, options: [
        { value: 'copper', label: 'Copper' },
        { value: 'pvc', label: 'PVC' },
        { value: 'galvanized', label: 'Galvanized Steel' },
        { value: 'pex', label: 'PEX' }
      ]},
      { label: 'Water Temperature', name: 'waterTemperature', type: 'number', unit: '°C', required: true, min: 0 },
      { label: 'System Type', name: 'systemType', type: 'select', required: true, options: [
        { value: 'cold', label: 'Cold Water' },
        { value: 'hot', label: 'Hot Water' },
        { value: 'both', label: 'Both' }
      ]}
    ]
  }
];

async function seedCalculationTemplates() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully');

    // Clear existing templates
    await CalculationFieldTemplate.deleteMany({});
    console.log('Cleared existing calculation field templates');

    // Insert sample templates
    const result = await CalculationFieldTemplate.insertMany(sampleTemplates);
    console.log(`Created ${result.length} calculation field templates`);

    console.log('Sample templates created:');
    result.forEach(template => {
      console.log(`- ${template.discipline} > ${template.subCategory} > ${template.calculation} (${template.fields.length} fields)`);
    });

  } catch (error) {
    console.error('Error seeding calculation templates:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

if (require.main === module) {
  seedCalculationTemplates();
}

module.exports = seedCalculationTemplates; 