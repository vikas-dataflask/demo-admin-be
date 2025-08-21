const express = require('express');
const router = express.Router();
const BuildingCategory = require('../models/BuildingCategory');

// Create new building category
router.post('/', async (req, res) => {
  try {
    const category = await BuildingCategory.create(req.body);
    res.status(201).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all building categories
router.get('/', async (req, res) => {
  try {
    const categories = await BuildingCategory.find().sort({ name: 1 });
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single building category
router.get('/:id', async (req, res) => {
  try {
    const category = await BuildingCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update building category
router.put('/:id', async (req, res) => {
  try {
    const category = await BuildingCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete building category
router.delete('/:id', async (req, res) => {
  try {
    const category = await BuildingCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      message: 'Building category deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 