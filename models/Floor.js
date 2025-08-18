const mongoose = require('mongoose');

const FloorSchema = new mongoose.Schema({
  building_type_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'BuildingType', 
    required: true 
  },
  buildingCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BuildingCategory',
    required: true
  },
  floor_name: { 
    type: String, 
    required: true,
    trim: true
  },
  typical_usage: {
    type: String,
    trim: true
  },
  floor_area_sqm: {
    type: Number,
    min: 0
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Floor', FloorSchema); 