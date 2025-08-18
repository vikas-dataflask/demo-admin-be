const mongoose = require('mongoose');

const manufacturerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  discipline: {
    type: String,
    required: true,
    trim: true
  },
  subCategory: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  website: {
    type: String,
    trim: true,
    default: ''
  },
  country: {
    type: String,
    trim: true,
    default: 'India'
  },
  logoUrl: {
    type: String,
    trim: true,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Create compound index for unique manufacturer per discipline-subcategory combination
manufacturerSchema.index({ name: 1, discipline: 1, subCategory: 1 }, { unique: true });

// Create index for efficient querying
manufacturerSchema.index({ discipline: 1, subCategory: 1 });

module.exports = mongoose.model('Manufacturer', manufacturerSchema); 