const mongoose = require('mongoose');

// Schema for individual rooms within a level
const RoomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  typical_area_sqm: {
    type: Number,
    min: 0,
    default: 0
  },
  occupancy_density: {
    type: Number,
    min: 0,
    default: 0
  },
  ventilation_type: {
    type: String,
    enum: ['Natural', 'Mechanical', 'Mixed', 'None'],
    default: 'Natural'
  },
  daylight_requirement: {
    type: String,
    enum: ['High', 'Medium', 'Low', 'None'],
    default: 'Medium'
  },
  technical_parameters: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, { _id: false });

// Schema for building levels
const LevelSchema = new mongoose.Schema({
  levelName: {
    type: String,
    required: true,
    trim: true
  },
  level_number: {
    type: Number,
    default: 0
  },
  typical_usage: {
    type: String,
    trim: true
  },
  floor_area_sqm: {
    type: Number,
    min: 0,
    default: 0
  },
  rooms: {
    type: [RoomSchema],
    default: []
  }
}, { _id: false });

const BuildingTypeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true
  },
  category_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'BuildingCategory', 
    required: true 
  },
  description: {
    type: String,
    trim: true
  },
  // New field for detailed level and room mapping
  levels: {
    type: [LevelSchema],
    default: []
  },
  // Metadata for the building type
  metadata: {
    total_floors: {
      type: Number,
      min: 0,
      default: 0
    },
    total_area_sqm: {
      type: Number,
      min: 0,
      default: 0
    },
    typical_height_m: {
      type: Number,
      min: 0,
      default: 0
    },
    construction_type: {
      type: String,
      enum: ['RCC', 'Steel', 'Composite', 'Load Bearing', 'Other'],
      default: 'RCC'
    },
    occupancy_type: {
      type: String,
      enum: ['Assembly', 'Business', 'Educational', 'Factory', 'High Hazard', 'Institutional', 'Mercantile', 'Residential', 'Storage', 'Utility'],
      default: 'Assembly'
    }
  }
}, { 
  timestamps: true 
});

// Index for efficient queries
BuildingTypeSchema.index({ name: 1, category_id: 1 });
BuildingTypeSchema.index({ 'levels.levelName': 1 });
BuildingTypeSchema.index({ 'levels.rooms.name': 1 });

module.exports = mongoose.model('BuildingType', BuildingTypeSchema); 