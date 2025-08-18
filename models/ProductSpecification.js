const mongoose = require('mongoose');

const ProductSpecificationSchema = new mongoose.Schema({
  disciplineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringDiscipline',
    required: true
  },
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringSubCategory',
    required: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  manufacturerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Manufacturer',
    required: true
  },
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true
  },
  capacityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductCapacity',
    required: true
  },
  technicalSpecs: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    required: true
  },
  imageUrl: {
    type: String,
    trim: true
  },
  createdBy: {
    type: String,
    required: false,
    default: 'system'
  },
  lastModifiedBy: {
    type: String,
    required: false,
    default: 'system'
  },
  changeHistory: [{
    field: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed,
    changedBy: {
      type: String,
      default: 'system'
    },
    changedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, { 
  timestamps: true 
});

// Compound index to ensure unique specifications per product combination
ProductSpecificationSchema.index({
  disciplineId: 1,
  subCategoryId: 1,
  productId: 1,
  manufacturerId: 1,
  locationId: 1,
  capacityId: 1
}, { unique: true });

// Pre-save middleware to track changes - DISABLED for now
// ProductSpecificationSchema.pre('save', function(next) {
//   // Change tracking will be implemented later
//   next();
// });

module.exports = mongoose.model('ProductSpecification', ProductSpecificationSchema); 