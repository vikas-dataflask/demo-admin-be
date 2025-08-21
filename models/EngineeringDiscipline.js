const mongoose = require('mongoose');

const EngineeringDisciplineSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true
  },
  description: { 
    type: String, 
    trim: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('EngineeringDiscipline', EngineeringDisciplineSchema); 