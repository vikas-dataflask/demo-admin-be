const mongoose = require('mongoose');

const CalculationFieldTemplateSchema = new mongoose.Schema({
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
  calculation: {
    type: String,
    required: true,
    trim: true
  },
  fields: [
    {
      label: {
        type: String,
        required: true,
        trim: true
      },
      name: {
        type: String,
        required: true,
        trim: true
      },
      type: {
        type: String,
        enum: ['text', 'number', 'select', 'textarea', 'checkbox'],
        default: 'text'
      },
      unit: {
        type: String,
        trim: true
      },
      required: {
        type: Boolean,
        default: false
      },
      options: [{
        value: String,
        label: String
      }],
      placeholder: String,
      min: Number,
      max: Number,
      step: Number
    }
  ]
}, { timestamps: true });

// Compound index to ensure unique templates per calculation
CalculationFieldTemplateSchema.index({ discipline: 1, subCategory: 1, calculation: 1 }, { unique: true });

module.exports = mongoose.model('CalculationFieldTemplate', CalculationFieldTemplateSchema); 