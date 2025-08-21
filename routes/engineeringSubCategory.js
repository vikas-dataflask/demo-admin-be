const express = require('express');
const router = express.Router();
const EngineeringSubCategory = require('../models/EngineeringSubCategory');
const EngineeringDiscipline = require('../models/EngineeringDiscipline');

// Create new engineering subcategory
router.post('/', async (req, res) => {
  try {
    const { discipline_id, name } = req.body;
    
    // Validate required fields
    if (!discipline_id) {
      return res.status(400).json({
        success: false,
        error: 'Engineering Discipline is required'
      });
    }
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'SubCategory Name is required'
      });
    }
    
    // Validate that the discipline exists
    const discipline = await EngineeringDiscipline.findById(discipline_id);
    if (!discipline) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Engineering Discipline ID'
      });
    }
    
    const subcategory = await EngineeringSubCategory.create(req.body);
    const populatedSubcategory = await EngineeringSubCategory.findById(subcategory._id)
      .populate('discipline_id');
    res.status(201).json({
      success: true,
      data: populatedSubcategory
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering subcategories (with optional discipline filter)
router.get('/', async (req, res) => {
  try {
    const { discipline_id } = req.query;
    
    // If discipline_id is provided, return filtered subcategories
    if (discipline_id) {
      const subcategories = await EngineeringSubCategory.find({ discipline_id })
        .populate('discipline_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: subcategories
      });
    }
    
    // Otherwise, return all subcategories grouped by discipline
    const disciplines = await EngineeringDiscipline.find().sort({ createdAt: 1 });
    const groupedData = [];
    
    for (const discipline of disciplines) {
      const subcategories = await EngineeringSubCategory.find({ discipline_id: discipline._id })
        .select('name _id description')
        .sort({ createdAt: 1 });
      
      if (subcategories.length > 0) {
        groupedData.push({
          discipline: {
            name: discipline.name,
            _id: discipline._id,
            description: discipline.description
          },
          subcategories: subcategories
        });
      }
    }
    
    res.json({
      success: true,
      data: groupedData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all subcategories as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const subcategories = await EngineeringSubCategory.find()
      .populate('discipline_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: subcategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering subcategory by ID
router.get('/:id', async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findById(req.params.id)
      .populate('discipline_id');
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering subcategory
router.put('/:id', async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('discipline_id');
    
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering subcategory
router.delete('/:id', async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findByIdAndDelete(req.params.id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering subcategory deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 