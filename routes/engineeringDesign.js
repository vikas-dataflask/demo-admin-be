const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Create a schema for engineering design submissions
const EngineeringDesignSchema = new mongoose.Schema({
  // Project selections
  discipline: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringDiscipline',
    required: true,
    index: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringSubCategory',
    required: true,
    index: true
  },
  calculation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringCalculation',
    required: true,
    index: true
  },
  location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true,
    index: true
  },
  buildingCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BuildingCategory',
    required: true,
    index: true
  },
  buildingType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BuildingType',
    required: true,
    index: true
  },
  
  // Section 1: Global calculation parameters
  calculationData: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  
  // Section 2: All calculation-specific factor data
  // Room-based calculations (Lighting, HVAC, etc.)
  factorRoomData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Panel-based calculations (Breaker Sizing)
  panelData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Pipe-based calculations (Head Loss Calculation)
  pipeData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Product-based calculations (Power Requirement, Fire Extinguisher, etc.)
  productData: {
    type: Map,
    of: [{
      productId: String,
      quantity: Number,
      productName: String
    }]
  },
  
  // Condenser-based calculations (Condenser Pressure Drop)
  condenserData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Chiller-based calculations (Chiller Pressure Drop)
  chillerData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Water demand calculations (Water Demand)
  waterDemandData: {
    occupancy: {
      type: [{
        type: String,
        count: Number,
        lpcd: Number,
        totalDemand: Number
      }],
      default: undefined
    },
    carpetArea: Number,
    gardeningArea: Number,
    coolingTowerMakeup: Number,
    specialFactors: {
      type: [{
        name: String,
        usage: Number
      }],
      default: undefined
    }
  },
  
  // Water supply calculations (Water Supply Pipe Sizing)
  waterSupplyData: {
    type: Map,
    of: {
      type: Map,
      of: Number
    }
  },
  
  // Drainage calculations (Drainage Pipe Sizing)
  drainageData: {
    type: Map,
    of: {
      type: Map,
      of: Number
    }
  },
  
  // Head loss calculations (Head Loss Calculation)
  headLossData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // System type for pipe-based calculations
  systemType: String,
  
  // Legacy field for backward compatibility
  roomData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Metadata
  projectName: {
    type: String,
    default: 'Engineering Design Project',
    index: true
  },
  description: String,
  status: {
    type: String,
    enum: ['draft', 'submitted', 'approved', 'rejected'],
    default: 'draft',
    index: true
  },
  submittedBy: String,
  submittedAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Add compound indexes for better query performance
EngineeringDesignSchema.index({ discipline: 1, subCategory: 1, calculation: 1 });
EngineeringDesignSchema.index({ buildingType: 1, status: 1 });
EngineeringDesignSchema.index({ submittedAt: -1 });

// Calculation type configuration mapping
const CALCULATION_TYPE_CONFIGS = {
  'DIALUX': {
    relevantSections: ['factorRoomData', 'calculationData'],
    isRoomBased: true,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'HEAT LOAD': {
    relevantSections: ['factorRoomData', 'calculationData'],
    isRoomBased: true,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'VENTILATION': {
    relevantSections: ['factorRoomData', 'calculationData'],
    isRoomBased: true,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'HVAC': {
    relevantSections: ['factorRoomData', 'calculationData'],
    isRoomBased: true,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'BREAKER SIZING': {
    relevantSections: ['panelData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: true,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'CABLE SIZING': {
    relevantSections: ['panelData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: true,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'HEAD LOSS CALCULATION': {
    relevantSections: ['pipeData', 'systemType', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: true,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'POWER REQUIREMENT': {
    relevantSections: ['productData', 'calculationData'],
    isRoomBased: false,
    isProductBased: true,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'FIRE EXTINGUISHER': {
    relevantSections: ['productData', 'calculationData'],
    isRoomBased: false,
    isProductBased: true,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'LIGHTING': {
    relevantSections: ['productData', 'calculationData'],
    isRoomBased: false,
    isProductBased: true,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'CONDENSER PRESSURE DROP': {
    relevantSections: ['condenserData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: true,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'CHILLER PRESSURE DROP': {
    relevantSections: ['chillerData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: true,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'WATER DEMAND': {
    relevantSections: ['waterDemandData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: true,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'WATER SUPPLY PIPE SIZING': {
    relevantSections: ['waterSupplyData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: true,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'DRAINAGE PIPE SIZING': {
    relevantSections: ['waterDemandData', 'drainageData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: true,
    isWaterSupplyBased: false,
    isDrainageBased: true,
    isWaterSupplyBased: false,
    isHeadLossBased: false
  },
  'HEAD LOSS': {
    relevantSections: ['headLossData', 'calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: true
  },
  'DUCT SIZING': {
    relevantSections: ['factorRoomData', 'calculationData'],
    isRoomBased: true,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  },
  'FIRE ALARM': {
    relevantSections: ['productData', 'calculationData'],
    isRoomBased: false,
    isProductBased: true,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  }
};

// Helper function to get calculation configuration
const getCalculationConfig = (calculationName) => {
  if (!calculationName) return null;
  
  console.log(`🔍 Backend: Looking for calculation config for: "${calculationName}"`);
  console.log(`🔍 Backend: Available configs:`, Object.keys(CALCULATION_TYPE_CONFIGS));
  
  // Find exact match first
  const exactMatch = CALCULATION_TYPE_CONFIGS[calculationName.toUpperCase()];
  if (exactMatch) {
    console.log(`✅ Backend: Found exact match for "${calculationName}"`);
    return exactMatch;
  }
  
  // Find partial matches for flexibility
  for (const [key, config] of Object.entries(CALCULATION_TYPE_CONFIGS)) {
    if (calculationName.toUpperCase().includes(key) || key.includes(calculationName.toUpperCase())) {
      console.log(`✅ Backend: Found partial match for "${calculationName}" -> "${key}"`);
      return config;
    }
  }
  
  console.log(`⚠️ Backend: No match found for "${calculationName}", using default config`);
  // Default fallback for unknown calculations
  return {
    relevantSections: ['calculationData'],
    isRoomBased: false,
    isProductBased: false,
    isPanelBased: false,
    isPipeBased: false,
    isCondenserBased: false,
    isChillerBased: false,
    isWaterDemandBased: false,
    isWaterSupplyBased: false,
    isDrainageBased: false,
    isHeadLossBased: false
  };
};

// Helper function to check if a Map is empty
const isMapEmpty = (mapData) => {
  if (!mapData || !(mapData instanceof Map)) return true;
  return mapData.size === 0;
};

// Helper function to check if an object is empty (handles both Map and plain objects)
const isObjectEmpty = (obj) => {
  if (!obj) return true;
  if (obj instanceof Map) return obj.size === 0;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') {
    // Check if it's an empty object {}
    const keys = Object.keys(obj);
    if (keys.length === 0) return true;
    
    // Check if all values are empty/undefined/null
    for (const key of keys) {
      const value = obj[key];
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value) && value.length > 0) return false;
        if (typeof value === 'object' && !isObjectEmpty(value)) return false;
        if (typeof value !== 'object') return false; // Has a non-object value (including 0)
      }
    }
    return true; // All values are empty
  }
  return false;
};

// Helper function to check if water demand data has meaningful content
const isWaterDemandEmpty = (waterDemandData) => {
  if (!waterDemandData) return true;
  
  // Check if it's an empty object {}
  if (isObjectEmpty(waterDemandData)) return true;
  
  // Check if all arrays are empty/undefined and all numeric values are 0/undefined/null
  const hasOccupancy = waterDemandData.occupancy && Array.isArray(waterDemandData.occupancy) && waterDemandData.occupancy.length > 0;
  const hasAreas = (waterDemandData.carpetArea !== undefined && waterDemandData.carpetArea !== null) ||
                   (waterDemandData.gardeningArea !== undefined && waterDemandData.gardeningArea !== null) ||
                   (waterDemandData.coolingTowerMakeup !== undefined && waterDemandData.coolingTowerMakeup !== null);
  const hasSpecialFactors = waterDemandData.specialFactors && Array.isArray(waterDemandData.specialFactors) && waterDemandData.specialFactors.length > 0;
  
  // If all are empty/falsy/undefined, consider it empty
  return !hasOccupancy && !hasAreas && !hasSpecialFactors;
};

// Helper function to check if product data has meaningful content
const isProductDataEmpty = (productData) => {
  if (!productData) return true;
  
  // Handle both Map and plain object
  if (productData instanceof Map) {
    if (productData.size === 0) return true;
    
    // Check if any room has products with actual data
    for (const [roomName, products] of productData) {
      if (Array.isArray(products) && products.length > 0) {
        for (const product of products) {
          if (product.productId && product.quantity) {
            return false; // Found at least one valid product
          }
        }
      }
    }
    return true;
  } else if (typeof productData === 'object') {
    // Handle plain object case
    const keys = Object.keys(productData);
    if (keys.length === 0) return true;
    
    for (const roomName of keys) {
      const products = productData[roomName];
      if (Array.isArray(products) && products.length > 0) {
        for (const product of products) {
          if (product.productId && product.quantity) {
            return false; // Found at least one valid product
          }
        }
      }
    }
    return true;
  }
  
  return true;
};

// Helper function to strip empty sections from the data based on calculation type
const stripEmptySections = (data, calculationName) => {
  const cleanedData = { ...data };
  const strippedSections = [];
  
  // Get calculation configuration to determine what should be kept
  const calcConfig = getCalculationConfig(calculationName);
  console.log(`🔍 Calculation config for "${calculationName}":`, calcConfig);
  
  if (!calcConfig) {
    console.log('⚠️ No calculation config found, using fallback logic');
    // Fallback: strip all empty sections
    return stripAllEmptySections(cleanedData);
  }
  
  // Define all possible sections
  const allSections = {
    factorRoomData: { data: cleanedData.factorRoomData, shouldKeep: calcConfig.isRoomBased },
    panelData: { data: cleanedData.panelData, shouldKeep: calcConfig.isPanelBased },
    pipeData: { data: cleanedData.pipeData, shouldKeep: calcConfig.isPipeBased },
    productData: { data: cleanedData.productData, shouldKeep: calcConfig.isProductBased },
    condenserData: { data: cleanedData.condenserData, shouldKeep: calcConfig.isCondenserBased },
    chillerData: { data: cleanedData.chillerData, shouldKeep: calcConfig.isChillerBased },
    waterDemandData: { data: cleanedData.waterDemandData, shouldKeep: calcConfig.isWaterDemandBased },
    waterSupplyData: { data: cleanedData.waterSupplyData, shouldKeep: calcConfig.isWaterSupplyBased },
    drainageData: { data: cleanedData.drainageData, shouldKeep: calcConfig.isDrainageBased },
    headLossData: { data: cleanedData.headLossData, shouldKeep: calcConfig.isHeadLossBased },
    systemType: { data: cleanedData.systemType, shouldKeep: calcConfig.isPipeBased }
  };
  
  // Process each section based on calculation type
  for (const [sectionName, sectionInfo] of Object.entries(allSections)) {
    console.log(`🔍 Processing section: ${sectionName}, shouldKeep: ${sectionInfo.shouldKeep}, data:`, sectionInfo.data);
    
    if (!sectionInfo.shouldKeep) {
      // This section is not relevant for this calculation type - ALWAYS DELETE
      if (cleanedData[sectionName] !== undefined) {
        console.log(`🗑️ Deleting irrelevant section: ${sectionName}`);
        delete cleanedData[sectionName];
        strippedSections.push(`${sectionName} (irrelevant for ${calculationName})`);
      }
        } else {
      // This section is relevant. Preserve it even if empty to keep structure for the client/UI.
      const isEmpty = isSectionEmpty(sectionName, sectionInfo.data);
      console.log(`🔍 Section ${sectionName} is relevant, isEmpty: ${isEmpty}`);
      if (sectionInfo.data === undefined) {
        // initialize with empty object to satisfy Mongoose Map fields
        cleanedData[sectionName] = {};
        console.log(`🧩 Initialized missing relevant section: ${sectionName} -> {}`);
      } else {
        cleanedData[sectionName] = sectionInfo.data;
      }
    }
  }
  
  // Always check calculationData (handle both Map and plain object)
  if (cleanedData.calculationData) {
    console.log('🔍 Checking calculationData:', {
      type: typeof cleanedData.calculationData,
      isMap: cleanedData.calculationData instanceof Map,
      isObject: typeof cleanedData.calculationData === 'object',
      keys: Object.keys(cleanedData.calculationData),
      data: cleanedData.calculationData
    });
    
    const isCalcDataEmpty = cleanedData.calculationData instanceof Map 
      ? isMapEmpty(cleanedData.calculationData)
      : isObjectEmpty(cleanedData.calculationData);
    
    console.log('🔍 calculationData isEmpty:', isCalcDataEmpty);
    
    if (isCalcDataEmpty) {
      delete cleanedData.calculationData;
      strippedSections.push('calculationData (empty)');
    }
  }
  
  if (strippedSections.length > 0) {
    console.log(`🧹 Stripped ${strippedSections.length} sections for ${calculationName}:`, strippedSections);
  } else {
    console.log(`✅ No sections stripped for ${calculationName} - all relevant data is valid`);
  }
  
  return cleanedData;
};

// Fallback function to strip all empty sections (for unknown calculation types)
const stripAllEmptySections = (data) => {
  const cleanedData = { ...data };
  const strippedSections = [];
  
  // Remove empty Map-based sections
  if (isMapEmpty(cleanedData.factorRoomData)) {
    delete cleanedData.factorRoomData;
    strippedSections.push('factorRoomData');
  }
  
  if (isMapEmpty(cleanedData.panelData)) {
    delete cleanedData.panelData;
    strippedSections.push('panelData');
  }
  
  if (isMapEmpty(cleanedData.pipeData)) {
    delete cleanedData.pipeData;
    strippedSections.push('pipeData');
  }
  
  if (isProductDataEmpty(cleanedData.productData)) {
    delete cleanedData.productData;
    strippedSections.push('productData');
  }
  
  if (isMapEmpty(cleanedData.condenserData)) {
    delete cleanedData.condenserData;
    strippedSections.push('condenserData');
  }
  
  if (isMapEmpty(cleanedData.chillerData)) {
    delete cleanedData.chillerData;
    strippedSections.push('chillerData');
  }
  
  if (isWaterDemandEmpty(cleanedData.waterDemandData)) {
    delete cleanedData.waterDemandData;
    strippedSections.push('waterDemandData');
  }
  
  if (isMapEmpty(cleanedData.waterSupplyData)) {
    delete cleanedData.waterSupplyData;
    strippedSections.push('waterSupplyData');
  }
  
  if (isMapEmpty(cleanedData.drainageData)) {
    delete cleanedData.drainageData;
    strippedSections.push('drainageData');
  }
  
  if (isMapEmpty(cleanedData.headLossData)) {
    delete cleanedData.headLossData;
    strippedSections.push('headLossData');
  }
  
  // Remove empty systemType
  if (!cleanedData.systemType || cleanedData.systemType.trim() === '') {
    delete cleanedData.systemType;
    strippedSections.push('systemType');
  }
  
  // Remove empty calculationData (handle both Map and plain object)
  if (cleanedData.calculationData) {
    const isCalcDataEmpty = cleanedData.calculationData instanceof Map 
      ? isMapEmpty(cleanedData.calculationData)
      : isObjectEmpty(cleanedData.calculationData);
    
    if (isCalcDataEmpty) {
      // preserve empty calculationData to keep structure
      console.log('ℹ️ Preserving empty calculationData for structure.');
    }
  }
  
  if (strippedSections.length > 0) {
    console.log(`🧹 Stripped ${strippedSections.length} empty sections (fallback):`, strippedSections);
  }
  
  return cleanedData;
};

// Helper function to check if a specific section is empty
const isSectionEmpty = (sectionName, sectionData) => {
  switch (sectionName) {
    case 'factorRoomData':
    case 'panelData':
    case 'pipeData':
    case 'condenserData':
    case 'chillerData':
    case 'waterSupplyData':
    case 'drainageData':
    case 'headLossData':
      return isObjectEmpty(sectionData);
    
    case 'productData':
      return isProductDataEmpty(sectionData);
    
    case 'waterDemandData':
      return isWaterDemandEmpty(sectionData);
    
    case 'systemType':
      return !sectionData || sectionData.trim() === '';
    
    default:
      return false;
  }
};

// Add a method to get calculation summary
EngineeringDesignSchema.methods.getCalculationSummary = function() {
  const summary = {
    hasGlobalParams: this.calculationData && this.calculationData.size > 0,
    hasRoomFactors: this.factorRoomData && this.factorRoomData.size > 0,
    hasPanelData: this.panelData && this.panelData.size > 0,
    hasPipeData: this.pipeData && this.pipeData.size > 0,
    hasProductData: this.productData && this.productData.size > 0,
    hasCondenserData: this.condenserData && this.condenserData.size > 0,
    hasChillerData: this.chillerData && this.chillerData.size > 0,
    hasWaterDemand: this.waterDemandData && this.waterDemandData.occupancy && this.waterDemandData.occupancy.length > 0,
    hasWaterSupply: this.waterSupplyData && this.waterSupplyData.size > 0,
    hasDrainage: this.drainageData && this.drainageData.size > 0,
    hasHeadLoss: this.headLossData && this.headLossData.size > 0,
    systemType: this.systemType || null
  };
  
  return summary;
};

// Create the model
const EngineeringDesign = mongoose.model('EngineeringDesign', EngineeringDesignSchema);

// Create new engineering design submission
router.post('/', async (req, res) => {
  try {
    console.log('📥 Received engineering design submission:');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('Content-Type:', req.headers['content-type']);
    
    const {
      discipline,
      subCategory,
      calculation,
      location,
      buildingCategory,
      buildingType,
      calculationData,
      factorRoomData,
      panelData,
      pipeData,
      productData,
      condenserData,
      chillerData,
      waterDemandData,
      waterSupplyData,
      drainageData,
      headLossData,
      systemType,
      roomData, // Legacy field for backward compatibility
      projectName,
      description
    } = req.body;

    console.log('🔧 Creating engineering design object with data:');
    console.log('Basic fields:', { discipline, subCategory, calculation, location, buildingCategory, buildingType });
    console.log('Section 1 - calculationData:', calculationData);
    console.log('Section 2 - factorRoomData:', factorRoomData);
    console.log('Section 2 - panelData:', panelData);
    console.log('Section 2 - pipeData:', pipeData);
    console.log('Section 2 - productData:', productData);
    console.log('Section 2 - condenserData:', condenserData);
    console.log('Section 2 - chillerData:', chillerData);
    console.log('Section 2 - waterDemandData:', waterDemandData);
    console.log('Section 2 - waterSupplyData:', waterSupplyData);
    console.log('Section 2 - drainageData:', drainageData);
    console.log('Section 2 - headLossData:', headLossData);
    console.log('Section 2 - systemType:', systemType);
    console.log('Metadata:', { projectName, description });
    
    // Get calculation name for dynamic section stripping
    const calculationName = req.body.calculationName || req.body.normalizedCalculationName || calculation;
    console.log(`🎯 Processing calculation: ${calculationName}`);
    console.log(`🔍 calculationName sources:`, {
      fromBody: req.body.calculationName,
      fromNormalized: req.body.normalizedCalculationName,
      fromCalculation: calculation
    });
    
    // Strip empty sections before saving based on calculation type
    const cleanedData = stripEmptySections({
      discipline,
      subCategory,
      calculation,
      location,
      buildingCategory,
      buildingType,
      calculationData,
      factorRoomData,
      panelData,
      pipeData,
      productData,
      condenserData,
      chillerData,
      waterDemandData,
      waterSupplyData,
      drainageData,
      headLossData,
      systemType,
      roomData, // Keep for backward compatibility
      projectName,
      description
    }, calculationName);
    
    console.log('🧹 Cleaned data after stripping empty sections:', cleanedData);
    
    // Remove any undefined fields before creating the document
    const finalData = {};
    for (const [key, value] of Object.entries(cleanedData)) {
      if (value !== undefined && value !== null) {
        finalData[key] = value;
      } else {
        console.log(`🗑️ Filtering out undefined/null field: ${key} = ${value}`);
      }
    }
    
    console.log('🎯 Final data being saved to database:', finalData);
    
    const engineeringDesign = new EngineeringDesign({
      ...finalData,
      status: 'submitted',
      submittedAt: new Date(),
      lastModified: new Date()
    });

    console.log('💾 Saving engineering design to database...');
    const savedDesign = await engineeringDesign.save();
    console.log('✅ Design saved successfully with ID:', savedDesign._id);
    console.log('Saved design data:', JSON.stringify(savedDesign, null, 2));
    
    // Populate references for response
    console.log('🔍 Populating references...');
    const populatedDesign = await EngineeringDesign.findById(savedDesign._id)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');
    console.log('✅ References populated successfully');

    res.status(201).json({
      success: true,
      data: populatedDesign,
      message: 'Engineering design submitted successfully'
    });
  } catch (error) {
    console.error('Error creating engineering design:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering design submissions
router.get('/', async (req, res) => {
  try {
    const { status, buildingType, calculation } = req.query;
    
    let filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (buildingType) {
      filter.buildingType = buildingType;
    }
    
    if (calculation) {
      filter.calculation = calculation;
    }

    const designs = await EngineeringDesign.find(filter)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType')
      .sort({ createdAt: -1 });

    // Add calculation summaries to each design
    const designsWithSummary = designs.map(design => {
      const designObj = design.toObject();
      designObj.calculationSummary = design.getCalculationSummary();
      return designObj;
    });

    res.json({
      success: true,
      data: designsWithSummary
    });
  } catch (error) {
    console.error('Error fetching engineering designs:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single engineering design submission
router.get('/:id', async (req, res) => {
  try {
    const design = await EngineeringDesign.findById(req.params.id)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    const designObj = design.toObject();
    designObj.calculationSummary = design.getCalculationSummary();

    res.json({
      success: true,
      data: designObj
    });
  } catch (error) {
    console.error('Error fetching engineering design:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering design submission
router.put('/:id', async (req, res) => {
  try {
    // First, get the existing design to determine the calculation type
    const existingDesign = await EngineeringDesign.findById(req.params.id);
    if (!existingDesign) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    const {
      calculationData,
      factorRoomData,
      panelData,
      pipeData,
      productData,
      condenserData,
      chillerData,
      waterDemandData,
      waterSupplyData,
      drainageData,
      headLossData,
      systemType,
      roomData, // Legacy field for backward compatibility
      projectName,
      description,
      status
    } = req.body;

    // Get calculation name from existing design for dynamic section stripping
    const calculationName = existingDesign.calculation?.name || existingDesign.calculation;
    console.log(`🎯 Updating calculation: ${calculationName}`);

    // Strip empty sections before updating based on calculation type
    const cleanedUpdateData = stripEmptySections({
      calculationData,
      factorRoomData,
      panelData,
      pipeData,
      productData,
      condenserData,
      chillerData,
      waterDemandData,
      waterSupplyData,
      drainageData,
      headLossData,
      systemType,
      roomData, // Legacy compatibility
      projectName,
      description,
      status
    }, calculationName);
    
    console.log('🧹 Cleaned update data after stripping empty sections:', cleanedUpdateData);
    
    const updateData = {
      lastModified: new Date(),
      ...cleanedUpdateData
    };

    const design = await EngineeringDesign.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    res.json({
      success: true,
      data: design,
      message: 'Engineering design updated successfully'
    });
  } catch (error) {
    console.error('Error updating engineering design:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering design submission
router.delete('/:id', async (req, res) => {
  try {
    const design = await EngineeringDesign.findByIdAndDelete(req.params.id);

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    res.json({
      success: true,
      message: 'Engineering design deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test endpoint to verify data structure
router.post('/test', async (req, res) => {
  try {
    console.log('Test endpoint - Received data:', JSON.stringify(req.body, null, 2));
    
    // Validate the data structure
    const {
      discipline,
      subCategory,
      calculation,
      location,
      buildingCategory,
      buildingType,
      calculationData,
      factorRoomData,
      panelData,
      pipeData,
      productData,
      condenserData,
      chillerData,
      waterDemandData,
      waterSupplyData,
      drainageData,
      headLossData,
      systemType,
      projectName,
      description
    } = req.body;

    const validation = {
      basicFields: {
        discipline: !!discipline,
        subCategory: !!subCategory,
        calculation: !!calculation,
        location: !!location,
        buildingCategory: !!buildingCategory,
        buildingType: !!buildingType
      },
      section1: {
        calculationData: !!calculationData,
        calculationDataSize: calculationData ? Object.keys(calculationData).length : 0
      },
      section2: {
        factorRoomData: !!factorRoomData,
        factorRoomDataSize: factorRoomData ? Object.keys(factorRoomData).length : 0,
        panelData: !!panelData,
        panelDataSize: panelData ? Object.keys(panelData).length : 0,
        pipeData: !!pipeData,
        pipeDataSize: pipeData ? Object.keys(pipeData).length : 0,
        productData: !!productData,
        productDataSize: productData ? Object.keys(productData).length : 0,
        condenserData: !!condenserData,
        condenserDataSize: condenserData ? Object.keys(condenserData).length : 0,
        chillerData: !!chillerData,
        chillerDataSize: chillerData ? Object.keys(chillerData).length : 0,
        waterDemandData: !!waterDemandData,
        waterDemandDataSize: waterDemandData ? Object.keys(waterDemandData).length : 0,
        waterSupplyData: !!waterSupplyData,
        waterSupplyDataSize: waterSupplyData ? Object.keys(waterSupplyData).length : 0,
        drainageData: !!drainageData,
        drainageDataSize: drainageData ? Object.keys(drainageData).length : 0,
        headLossData: !!headLossData,
        headLossDataSize: headLossData ? Object.keys(headLossData).length : 0,
        systemType: !!systemType
      },
      metadata: {
        projectName: !!projectName,
        description: !!description
      }
    };

    res.json({
      success: true,
      message: 'Data validation completed',
      validation,
      receivedData: {
        basicFields: { discipline, subCategory, calculation, location, buildingCategory, buildingType },
        section1: { calculationData },
        section2: { 
          factorRoomData, panelData, pipeData, productData, condenserData, 
          chillerData, waterDemandData, waterSupplyData, drainageData, 
          headLossData, systemType 
        },
        metadata: { projectName, description }
      }
    });
  } catch (error) {
    console.error('Error in test endpoint:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering design statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalDesigns = await EngineeringDesign.countDocuments();
    const statusCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const buildingTypeCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$buildingType',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'buildingtypes',
          localField: '_id',
          foreignField: '_id',
          as: 'buildingTypeInfo'
        }
      }
    ]);

    const calculationCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$calculation',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'engineeringcalculations',
          localField: '_id',
          foreignField: '_id',
          as: 'calculationInfo'
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalDesigns,
        statusCounts,
        buildingTypeCounts,
        calculationCounts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Migration endpoint for existing data
router.post('/migrate', async (req, res) => {
  try {
    console.log('Starting migration of existing engineering designs...');
    
    // Find all existing designs that might have old data structure
    const existingDesigns = await EngineeringDesign.find({
      $or: [
        { roomData: { $exists: true, $ne: null } },
        { factorRoomData: { $exists: false } },
        { panelData: { $exists: false } },
        { pipeData: { $exists: false } },
        { productData: { $exists: false } },
        { condenserData: { $exists: false } },
        { chillerData: { $exists: false } },
        { waterDemandData: { $exists: false } },
        { waterSupplyData: { $exists: false } },
        { drainageData: { $exists: false } },
        { headLossData: { $exists: false } }
      ]
    });

    console.log(`Found ${existingDesigns.length} designs to migrate`);

    let migratedCount = 0;
    for (const design of existingDesigns) {
      try {
        // Initialize missing fields with defaults
        const updateData = {};
        
        if (!design.factorRoomData) {
          updateData.factorRoomData = new Map();
        }
        if (!design.panelData) {
          updateData.panelData = new Map();
        }
        if (!design.pipeData) {
          updateData.pipeData = new Map();
        }
        if (!design.productData) {
          updateData.productData = new Map();
        }
        if (!design.condenserData) {
          updateData.condenserData = new Map();
        }
        if (!design.chillerData) {
          updateData.chillerData = new Map();
        }
        if (!design.waterDemandData) {
          updateData.waterDemandData = {
            occupancy: [],
            carpetArea: 0,
            gardeningArea: 0,
            coolingTowerMakeup: 0,
            specialFactors: []
          };
        }
        if (!design.waterSupplyData) {
          updateData.waterSupplyData = new Map();
        }
        if (!design.drainageData) {
          updateData.drainageData = new Map();
        }
        if (!design.headLossData) {
          updateData.headLossData = new Map();
        }
        if (!design.systemType) {
          updateData.systemType = '';
        }

        // If there's old roomData, try to migrate it to factorRoomData
        if (design.roomData && design.roomData.size > 0 && (!design.factorRoomData || design.factorRoomData.size === 0)) {
          updateData.factorRoomData = design.roomData;
        }

        if (Object.keys(updateData).length > 0) {
          await EngineeringDesign.findByIdAndUpdate(design._id, updateData);
          migratedCount++;
          console.log(`Migrated design ${design._id}`);
        }
      } catch (migrationError) {
        console.error(`Error migrating design ${design._id}:`, migrationError);
      }
    }

    res.json({
      success: true,
      message: `Migration completed. ${migratedCount} designs migrated.`,
      totalFound: existingDesigns.length,
      migratedCount
    });
  } catch (error) {
    console.error('Error during migration:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test endpoint for dynamic section stripping
router.post('/test-stripping', async (req, res) => {
  try {
    const { calculationName, testData } = req.body;
    
    if (!calculationName || !testData) {
      return res.status(400).json({
        success: false,
        error: 'Both calculationName and testData are required'
      });
    }
    
    console.log(`🧪 Testing section stripping for calculation: ${calculationName}`);
    console.log('📥 Test data:', JSON.stringify(testData, null, 2));
    
    // Test the dynamic section stripping
    const cleanedData = stripEmptySections(testData, calculationName);
    
    console.log('🧹 Result after stripping:', JSON.stringify(cleanedData, null, 2));
    
    res.json({
      success: true,
      originalData: testData,
      cleanedData: cleanedData,
      calculationName: calculationName,
      message: 'Section stripping test completed'
    });
  } catch (error) {
    console.error('Error during test:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Cleanup endpoint to remove empty sections from existing records
router.post('/cleanup-empty-sections', async (req, res) => {
  try {
    console.log('🧹 Starting cleanup of empty sections from existing records...');
    
    // Find all designs that might have empty sections
    const existingDesigns = await EngineeringDesign.find({});
    console.log(`Found ${existingDesigns.length} designs to check`);
    
    let cleanedCount = 0;
    let totalSectionsRemoved = 0;
    
    for (const design of existingDesigns) {
      try {
        // Get calculation name for dynamic stripping
        const calculationName = design.calculation?.name || design.calculation;
        if (!calculationName) {
          console.log(`Skipping design ${design._id} - no calculation name`);
          continue;
        }
        
        console.log(`Processing design ${design._id} with calculation: ${calculationName}`);
        
        // Convert to plain object for processing
        const designObj = design.toObject();
        
        // Apply dynamic section stripping
        const cleanedData = stripEmptySections(designObj, calculationName);
        
        // Check if any sections were removed
        const originalKeys = Object.keys(designObj);
        const cleanedKeys = Object.keys(cleanedData);
        const removedKeys = originalKeys.filter(key => !cleanedKeys.includes(key));
        
        if (removedKeys.length > 0) {
          console.log(`🧹 Removed ${removedKeys.length} empty sections:`, removedKeys);
          totalSectionsRemoved += removedKeys.length;
          
          // Update the design with cleaned data
          const updateData = {};
          for (const key of removedKeys) {
            updateData[key] = undefined; // Set to undefined to remove the field
          }
          
          await EngineeringDesign.findByIdAndUpdate(design._id, updateData);
          cleanedCount++;
          
          console.log(`✅ Cleaned design ${design._id}`);
        } else {
          console.log(`✅ Design ${design._id} already clean`);
        }
        
      } catch (cleanupError) {
        console.error(`Error cleaning design ${design._id}:`, cleanupError);
      }
    }
    
    res.json({
      success: true,
      message: `Cleanup completed. ${cleanedCount} designs cleaned, ${totalSectionsRemoved} empty sections removed.`,
      totalDesigns: existingDesigns.length,
      cleanedCount,
      totalSectionsRemoved
    });
  } catch (error) {
    console.error('Error during cleanup:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 