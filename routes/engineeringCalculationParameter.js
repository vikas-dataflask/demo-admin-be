const express = require('express');
const router = express.Router();
const EngineeringCalculationParameter = require('../models/EngineeringCalculationParameter');

// Create new engineering calculation parameter
router.post('/', async (req, res) => {
  try {
    const parameter = await EngineeringCalculationParameter.create(req.body);
    const populatedParameter = await EngineeringCalculationParameter.findById(parameter._id)
      .populate('building_type_id')
      .populate('room_type_id');
    res.status(201).json({
      success: true,
      data: populatedParameter
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering calculation parameters
router.get('/', async (req, res) => {
  try {
    const parameters = await EngineeringCalculationParameter.find()
      .populate('building_type_id')
      .populate('room_type_id')
      .sort({ city: 1, service: 1 });
    res.json({
      success: true,
      data: parameters
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get parameters by city
router.get('/city/:city', async (req, res) => {
  try {
    const parameters = await EngineeringCalculationParameter.find({ 
      city: { $regex: req.params.city, $options: 'i' } 
    })
      .populate('building_type_id')
      .populate('room_type_id')
      .sort({ service: 1 });
    res.json({
      success: true,
      data: parameters
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get parameters by service
router.get('/service/:service', async (req, res) => {
  try {
    const parameters = await EngineeringCalculationParameter.find({ 
      service: req.params.service 
    })
      .populate('building_type_id')
      .populate('room_type_id')
      .sort({ city: 1 });
    res.json({
      success: true,
      data: parameters
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get parameters by building type
router.get('/building/:buildingTypeId', async (req, res) => {
  try {
    const parameters = await EngineeringCalculationParameter.find({ 
      building_type_id: req.params.buildingTypeId 
    })
      .populate('building_type_id')
      .populate('room_type_id')
      .sort({ city: 1, service: 1 });
    res.json({
      success: true,
      data: parameters
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single engineering calculation parameter
router.get('/:id', async (req, res) => {
  try {
    const parameter = await EngineeringCalculationParameter.findById(req.params.id)
      .populate('building_type_id')
      .populate('room_type_id');
    if (!parameter) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation parameter not found'
      });
    }
    res.json({
      success: true,
      data: parameter
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering calculation parameter
router.put('/:id', async (req, res) => {
  try {
    const parameter = await EngineeringCalculationParameter.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('building_type_id')
      .populate('room_type_id');
    if (!parameter) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation parameter not found'
      });
    }
    res.json({
      success: true,
      data: parameter
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering calculation parameter
router.delete('/:id', async (req, res) => {
  try {
    const parameter = await EngineeringCalculationParameter.findByIdAndDelete(req.params.id);
    if (!parameter) {
      return res.status(404).json({
        success: false,
        error: 'Engineering calculation parameter not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering calculation parameter deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 