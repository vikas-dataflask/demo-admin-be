const mongoose = require('mongoose');

const EngineeringCalculationParameterSchema = new mongoose.Schema({
  city: { 
    type: String, 
    required: true,
    trim: true
  },
  building_type_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'BuildingType', 
    required: true 
  },
  room_type_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Room', 
    required: true 
  },
  service: { 
    type: String, 
    required: true,
    enum: ['Lighting', 'HVAC', 'Fire', 'Plumbing', 'Electrical'],
    trim: true
  },
  lux_level: {
    type: Number,
    min: 0
  },
  ach: {
    type: Number,
    min: 0
  },
  equipment_load_kw: {
    type: Number,
    min: 0
  },
  sensible_load_kw: {
    type: Number,
    min: 0
  },
  latent_load_kw: {
    type: Number,
    min: 0
  },
  water_demand_lph: {
    type: Number,
    min: 0
  },
  power_density_wsqm: {
    type: Number,
    min: 0
  },
  diversity_factor: {
    type: Number,
    min: 0,
    max: 1
  },
  fixture_type: {
    type: String,
    trim: true
  },
  cooling_type: {
    type: String,
    trim: true
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('EngineeringCalculationParameter', EngineeringCalculationParameterSchema); 