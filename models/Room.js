const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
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
  floor_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Floor', 
    required: true 
  },
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  typical_area_sqm: {
    type: Number,
    min: 0
  },
  occupancy_density: {
    type: Number,
    min: 0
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
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Room', RoomSchema); 