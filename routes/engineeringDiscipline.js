const express = require('express');
const router = express.Router();
const EngineeringDiscipline = require('../models/EngineeringDiscipline');

// Create new engineering discipline
router.post('/', async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.create(req.body);
    res.status(201).json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering disciplines
router.get('/', async (req, res) => {
  try {
    const disciplines = await EngineeringDiscipline.find().sort({ createdAt: 1 });
    res.json({
      success: true,
      data: disciplines
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering discipline by ID
router.get('/:id', async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findById(req.params.id);
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering discipline
router.put('/:id', async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering discipline
router.delete('/:id', async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findByIdAndDelete(req.params.id);
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering discipline deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 