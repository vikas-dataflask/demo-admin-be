const express = require('express');
const router = express.Router();
const EngineeringService = require('../models/EngineeringService');

// Create new engineering service
router.post('/', async (req, res) => {
  try {
    const service = await EngineeringService.create(req.body);
    const populatedService = await EngineeringService.findById(service._id)
      .populate('applicable_to_room_types');
    res.status(201).json({
      success: true,
      data: populatedService
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering services
router.get('/', async (req, res) => {
  try {
    const services = await EngineeringService.find()
      .populate('applicable_to_room_types')
      .sort({ name: 1 });
    res.json({
      success: true,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single engineering service
router.get('/:id', async (req, res) => {
  try {
    const service = await EngineeringService.findById(req.params.id)
      .populate('applicable_to_room_types');
    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Engineering service not found'
      });
    }
    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering service
router.put('/:id', async (req, res) => {
  try {
    const service = await EngineeringService.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('applicable_to_room_types');
    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Engineering service not found'
      });
    }
    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering service
router.delete('/:id', async (req, res) => {
  try {
    const service = await EngineeringService.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        error: 'Engineering service not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering service deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 