const mongoose = require('mongoose');

const EngineeringSubCategorySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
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
  is_active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Compound index to ensure unique subcategory names within each discipline
EngineeringSubCategorySchema.index({ name: 1, discipline_id: 1 }, { unique: true });

module.exports = mongoose.model('EngineeringSubCategory', EngineeringSubCategorySchema); 