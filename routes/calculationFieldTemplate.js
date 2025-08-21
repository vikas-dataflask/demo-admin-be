const express = require('express');
const router = express.Router();
const CalculationFieldTemplate = require('../models/CalculationFieldTemplate');

// Get all calculation field templates
router.get('/', async (req, res) => {
  try {
    const templates = await CalculationFieldTemplate.find().sort({ createdAt: 1 });
    res.json({
      success: true,
      data: templates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get calculation field template by discipline, subCategory, and calculation
router.get('/:discipline/:subCategory/:calculation', async (req, res) => {
  try {
    const { discipline, subCategory, calculation } = req.params;
    const template = await CalculationFieldTemplate.findOne({
      discipline,
      subCategory,
      calculation
    });
    
    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Calculation field template not found'
      });
    }
    
    res.json({
      success: true,
      data: template
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Create new calculation field template
router.post('/', async (req, res) => {
  try {
    const template = await CalculationFieldTemplate.create(req.body);
    res.status(201).json({
      success: true,
      data: template
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Update calculation field template
router.put('/:id', async (req, res) => {
  try {
    const template = await CalculationFieldTemplate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Calculation field template not found'
      });
    }
    
    res.json({
      success: true,
      data: template
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete calculation field template
router.delete('/:id', async (req, res) => {
  try {
    const template = await CalculationFieldTemplate.findByIdAndDelete(req.params.id);
    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Calculation field template not found'
      });
    }
    res.json({
      success: true,
      message: 'Calculation field template deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 