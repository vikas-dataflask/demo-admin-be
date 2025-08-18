const mongoose = require('mongoose');

const ProductCapacitySchema = new mongoose.Schema({
  product_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  // New hierarchy fields
  discipline_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'EngineeringDiscipline' 
  },
  sub_category_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'EngineeringSubCategory' 
  },
  // Updated capacity fields
  capacity_value: { 
    type: String, 
    required: true, 
    trim: true 
  },
  unit: { 
    type: String, 
    trim: true 
  },
  // Legacy fields for backward compatibility
  rating: { 
    type: String, 
    trim: true,
    required: false
  },
  model_no: { 
    type: String, 
    trim: true 
  },
  manufacturer: { 
    type: String, 
    trim: true 
  },
  description: { 
    type: String, 
    trim: true 
  },
  specifications: { 
    type: Map, 
    of: String 
  }
}, { timestamps: true });

// Pre-save hook to populate rating from capacity_value for backward compatibility
ProductCapacitySchema.pre('save', function(next) {
  if (this.capacity_value && !this.rating) {
    this.rating = this.capacity_value;
  }
  // Also populate capacity_value from rating if rating exists but capacity_value doesn't
  if (this.rating && !this.capacity_value) {
    this.capacity_value = this.rating;
  }
  next();
});

// Compound index to ensure unique capacity_value per product
ProductCapacitySchema.index({ product_id: 1, capacity_value: 1 }, { unique: true });

// Legacy index for backward compatibility
ProductCapacitySchema.index({ product_id: 1, rating: 1 }, { unique: true });

module.exports = mongoose.model('ProductCapacity', ProductCapacitySchema); 