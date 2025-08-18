const mongoose = require('mongoose');

const EngineeringCalculationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  sub_category_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'EngineeringSubCategory', 
    required: true 
  },
  discipline_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'EngineeringDiscipline', 
    required: true 
  },
  description: { 
    type: String, 
    trim: true 
  },
  calculation_code: { 
    type: String, 
    trim: true 
  },
  engineeringCalculationType: {
    type: String,
    enum: ['Building', 'Floor', 'Room'],
    required: true,
    default: 'Building'
  }
}, { timestamps: true });

// Compound index to ensure unique calculation names within each subcategory
EngineeringCalculationSchema.index({ name: 1, sub_category_id: 1 }, { unique: true });

module.exports = mongoose.model('EngineeringCalculation', EngineeringCalculationSchema); 