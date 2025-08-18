const express = require('express');
const router = express.Router();

// Specification templates for different product types
const specificationTemplates = {
  'LED Downlight': {
    fields: [
      { name: 'wattage', label: 'Wattage', type: 'number', unit: 'W', required: true, min: 0, max: 1000 },
      { name: 'inputVoltage', label: 'Input Voltage Range', type: 'text', unit: 'V', required: true },
      { name: 'lumenOutput', label: 'Lumen Output', type: 'number', unit: 'lm', required: true, min: 0 },
      { name: 'ipRating', label: 'IP Rating', type: 'text', required: false },
      { name: 'beamAngle', label: 'Beam Angle', type: 'number', unit: '°', required: false, min: 0, max: 360 },
      { name: 'mountingType', label: 'Mounting Type', type: 'select', options: ['Recessed', 'Surface', 'Suspended'], required: true },
      { name: 'bodyMaterial', label: 'Body Material', type: 'text', required: false },
      { name: 'colorTemperature', label: 'Color Temperature', type: 'number', unit: 'K', required: true, min: 2000, max: 10000 },
      { name: 'lifeHours', label: 'Life Hours', type: 'number', unit: 'hrs', required: false, min: 0 },
      { name: 'dimensions', label: 'Dimensions', type: 'text', required: false },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'kg', required: false, min: 0 }
    ]
  },
  'LED Panel Light': {
    fields: [
      { name: 'wattage', label: 'Wattage', type: 'number', unit: 'W', required: true, min: 0, max: 1000 },
      { name: 'inputVoltage', label: 'Input Voltage Range', type: 'text', unit: 'V', required: true },
      { name: 'lumenOutput', label: 'Lumen Output', type: 'number', unit: 'lm', required: true, min: 0 },
      { name: 'ipRating', label: 'IP Rating', type: 'text', required: false },
      { name: 'mountingType', label: 'Mounting Type', type: 'select', options: ['Recessed', 'Surface', 'Suspended'], required: true },
      { name: 'bodyMaterial', label: 'Body Material', type: 'text', required: false },
      { name: 'colorTemperature', label: 'Color Temperature', type: 'number', unit: 'K', required: true, min: 2000, max: 10000 },
      { name: 'lifeHours', label: 'Life Hours', type: 'number', unit: 'hrs', required: false, min: 0 },
      { name: 'dimensions', label: 'Dimensions', type: 'text', required: false },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'kg', required: false, min: 0 }
    ]
  },
  'MCCB': {
    fields: [
      { name: 'currentRating', label: 'Current Rating', type: 'number', unit: 'A', required: true, min: 0, max: 10000 },
      { name: 'voltageRating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true, min: 0, max: 1000 },
      { name: 'breakingCapacity', label: 'Breaking Capacity', type: 'number', unit: 'kA', required: true, min: 0, max: 100 },
      { name: 'numberOfPoles', label: 'Number of Poles', type: 'select', options: ['1', '2', '3', '4'], required: true },
      { name: 'tripUnit', label: 'Trip Unit Type', type: 'select', options: ['Thermal', 'Magnetic', 'Electronic'], required: true },
      { name: 'frameSize', label: 'Frame Size', type: 'text', required: false },
      { name: 'operatingTemperature', label: 'Operating Temperature', type: 'text', required: false },
      { name: 'standards', label: 'Standards Compliance', type: 'text', required: false }
    ]
  },
  'MCB': {
    fields: [
      { name: 'currentRating', label: 'Current Rating', type: 'number', unit: 'A', required: true, min: 0, max: 1000 },
      { name: 'voltageRating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true, min: 0, max: 1000 },
      { name: 'breakingCapacity', label: 'Breaking Capacity', type: 'number', unit: 'kA', required: true, min: 0, max: 50 },
      { name: 'numberOfPoles', label: 'Number of Poles', type: 'select', options: ['1', '2', '3', '4'], required: true },
      { name: 'tripCurve', label: 'Trip Curve', type: 'select', options: ['B', 'C', 'D', 'K', 'Z'], required: true },
      { name: 'standards', label: 'Standards Compliance', type: 'text', required: false }
    ]
  },
  'Chiller': {
    fields: [
      { name: 'coolingCapacity', label: 'Cooling Capacity', type: 'number', unit: 'TR', required: true, min: 0, max: 1000 },
      { name: 'powerConsumption', label: 'Power Consumption', type: 'number', unit: 'kW', required: true, min: 0, max: 1000 },
      { name: 'refrigerant', label: 'Refrigerant Type', type: 'text', required: true },
      { name: 'compressorType', label: 'Compressor Type', type: 'select', options: ['Scroll', 'Screw', 'Centrifugal'], required: true },
      { name: 'waterFlowRate', label: 'Water Flow Rate', type: 'number', unit: 'LPM', required: true, min: 0 },
      { name: 'inletWaterTemp', label: 'Inlet Water Temperature', type: 'number', unit: '°C', required: false, min: 0, max: 50 },
      { name: 'outletWaterTemp', label: 'Outlet Water Temperature', type: 'number', unit: '°C', required: false, min: 0, max: 50 },
      { name: 'dimensions', label: 'Dimensions', type: 'text', required: false },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'kg', required: false, min: 0 }
    ]
  },
  'Pump': {
    fields: [
      { name: 'flowRate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true, min: 0 },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true, min: 0, max: 500 },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true, min: 0, max: 1000 },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: false, min: 0, max: 100 },
      { name: 'impellerDiameter', label: 'Impeller Diameter', type: 'number', unit: 'mm', required: false, min: 0 },
      { name: 'inletDiameter', label: 'Inlet Diameter', type: 'number', unit: 'mm', required: false, min: 0 },
      { name: 'outletDiameter', label: 'Outlet Diameter', type: 'number', unit: 'mm', required: false, min: 0 },
      { name: 'operatingTemperature', label: 'Operating Temperature', type: 'text', required: false },
      { name: 'material', label: 'Material', type: 'text', required: false }
    ]
  },
  'Exhaust Fan': {
    fields: [
      { name: 'airFlow', label: 'Air Flow Rate', type: 'number', unit: 'CFM', required: true, min: 0 },
      { name: 'power', label: 'Power', type: 'number', unit: 'W', required: true, min: 0, max: 10000 },
      { name: 'voltage', label: 'Voltage', type: 'number', unit: 'V', required: true, min: 0, max: 1000 },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: false, min: 0 },
      { name: 'noiseLevel', label: 'Noise Level', type: 'number', unit: 'dB', required: false, min: 0, max: 100 },
      { name: 'impellerDiameter', label: 'Impeller Diameter', type: 'number', unit: 'mm', required: false, min: 0 },
      { name: 'mountingType', label: 'Mounting Type', type: 'select', options: ['Wall Mount', 'Ceiling Mount', 'Duct Mount'], required: true },
      { name: 'material', label: 'Material', type: 'text', required: false }
    ]
  },
  'Fire Extinguisher': {
    fields: [
      { name: 'capacity', label: 'Capacity', type: 'text', required: true },
      { name: 'type', label: 'Type', type: 'select', options: ['ABC', 'CO2', 'Foam', 'Water', 'DCP'], required: true },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'kg', required: false, min: 0 },
      { name: 'dimensions', label: 'Dimensions', type: 'text', required: false },
      { name: 'operatingTemperature', label: 'Operating Temperature', type: 'text', required: false },
      { name: 'standards', label: 'Standards Compliance', type: 'text', required: false }
    ]
  }
};

// GET /api/spec-template?productType=LED Downlight
router.get('/', (req, res) => {
  try {
    const { productType } = req.query;
    
    if (!productType) {
      return res.status(400).json({
        success: false,
        error: 'Product type is required'
      });
    }

    const template = specificationTemplates[productType];
    
    if (!template) {
      return res.status(404).json({
        success: false,
        error: `No specification template found for product type: ${productType}`
      });
    }

    res.json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('Error fetching specification template:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/spec-template/product-types
router.get('/product-types', (req, res) => {
  try {
    const productTypes = Object.keys(specificationTemplates);
    
    res.json({
      success: true,
      data: productTypes
    });
  } catch (error) {
    console.error('Error fetching product types:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router; 