const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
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
  mounting_type: { 
    type: String, 
    trim: true 
  },
  application: { 
    type: String, 
    required: true,
    enum: ['indoor', 'outdoor', 'both'],
    default: 'indoor'
  },
  description: { 
    type: String, 
    trim: true 
  },
  capacity: {
    type: String,
    trim: true,
    default: ''
  }
}, { timestamps: true });

// Compound index to ensure unique product names within each subcategory
ProductSchema.index({ name: 1, sub_category_id: 1 }, { unique: true });

module.exports = mongoose.model('Product', ProductSchema); 