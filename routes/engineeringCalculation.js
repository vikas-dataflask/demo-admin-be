const express = require('express');
const router = express.Router();
const EngineeringCalculation = require('../models/EngineeringCalculation');
const EngineeringSubCategory = require('../models/EngineeringSubCategory');
const EngineeringDiscipline = require('../models/EngineeringDiscipline');

// Create new engineering calculation
router.post('/', async (req, res) => {
  try {
    const calculation = await EngineeringCalculation.create(req.body);
    const populatedCalculation = await EngineeringCalculation.findById(calculation._id)
      .populate('sub_category_id')
      .populate('discipline_id');
    res.status(201).json({
      success: true,
      data: populatedCalculation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering calculations by hierarchy (discipline -> subcategory)
router.get('/hierarchy', async (req, res) => {
  try {
    const { discipline_id, sub_category_id } = req.query;
    
    // Validate that we have at least discipline_id
    if (!discipline_id) {
      return res.status(400).json({
        success: false,
        error: 'Discipline ID is required for hierarchy filtering'
      });
    }
    
    // Build filter object for hierarchy
    const filter = { discipline_id };
    
    if (sub_category_id) {
      filter.sub_category_id = sub_category_id;
    }
    
    // Fetch calculations with populated relationships
    const calculations = await EngineeringCalculation.find(filter)
      .populate('sub_category_id')
      .populate('discipline_id')
      .sort({ createdAt: 1 });
    
    res.json({
      success: true,
      data: calculations,
      count: calculations.length,
      filters: { discipline_id, sub_category_id }
    });
    
  } catch (error) {
    console.error('Error fetching engineering calculations by hierarchy:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering calculations (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { sub_category_id, discipline_id } = req.query;
    
    // If sub_category_id is provided, return filtered calculations
    if (sub_category_id) {
      const calculations = await EngineeringCalculation.find({ sub_category_id })
        .populate('sub_category_id')
        .populate('discipline_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: calculations
      });
    }
    
    // If discipline_id is provided, return filtered calculations
    if (discipline_id) {
      const calculations = await EngineeringCalculation.find({ discipline_id })
        .populate('sub_category_id')
        .populate('discipline_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: calculations
      });
    }
    
    // Otherwise, return all calculations grouped by discipline and subcategory
    const disciplines = await EngineeringDiscipline.find().sort({ createdAt: 1 });
    const groupedData = [];
    
    for (const discipline of disciplines) {
      const subcategories = await EngineeringSubCategory.find({ discipline_id: discipline._id })
        .sort({ createdAt: 1 });
      
      const disciplineGroup = {
        discipline: {
          name: discipline.name,
          _id: discipline._id,
          description: discipline.description
        },
        subcategories: []
      };
      
      for (const subcategory of subcategories) {
        const calculations = await EngineeringCalculation.find({ sub_category_id: subcategory._id })
          .select('name _id description calculation_code engineeringCalculationType')
          .sort({ createdAt: 1 });
        
        if (calculations.length > 0) {
          disciplineGroup.subcategories.push({
            subcategory: {
              name: subcategory.name,
              _id: subcategory._id,
              description: subcategory.description
            },
            calculations: calculations
          });
        }
      }
      
      if (disciplineGroup.subcategories.length > 0) {
        groupedData.push(disciplineGroup);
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

// Get all calculations as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const calculations = await EngineeringCalculation.find()
      .populate('sub_category_id')
      .populate('discipline_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: calculations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering calculation by ID
router.get('/:id', async (req, res) => {
  try {
    const calculation = await EngineeringCalculation.findById(req.params.id)
      .populate('sub_category_id')
      .populate('discipline_id');
    if (!calculation) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation not found'
      });
    }
    res.json({
      success: true,
      data: calculation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering calculation
router.put('/:id', async (req, res) => {
  try {
    const calculation = await EngineeringCalculation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('sub_category_id').populate('discipline_id');
    
    if (!calculation) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation not found'
      });
    }
    res.json({
      success: true,
      data: calculation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering calculation
router.delete('/:id', async (req, res) => {
  try {
    const calculation = await EngineeringCalculation.findByIdAndDelete(req.params.id);
    if (!calculation) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering calculation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 