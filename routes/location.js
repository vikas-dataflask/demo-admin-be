const express = require('express');
const router = express.Router();
const Location = require('../models/Location');

// Create new location
router.post('/', async (req, res) => {
  try {
    const location = await Location.create(req.body);
    res.status(201).json({
      success: true,
      data: location
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Location already exists. Country, state, and city combination must be unique.'
      });
    }
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all locations
router.get('/', async (req, res) => {
  try {
    const locations = await Location.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: locations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get states by country
router.get('/states/:country', async (req, res) => {
  try {
    const { country } = req.params;
    const states = await Location.distinct('state', { country: country });
    res.json({
      success: true,
      data: states.filter(state => state).sort()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get cities by state
router.get('/cities/:state', async (req, res) => {
  try {
    const { state } = req.params;
    const cities = await Location.distinct('city', { state: state });
    res.json({
      success: true,
      data: cities.filter(city => city).sort()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get location by ID
router.get('/:id', async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found'
      });
    }
    res.json({
      success: true,
      data: location
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update location
router.put('/:id', async (req, res) => {
  try {
    const location = await Location.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found'
      });
    }
    res.json({
      success: true,
      data: location
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Location already exists. Country, state, and city combination must be unique.'
      });
    }
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete location
router.delete('/:id', async (req, res) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);
    if (!location) {
      return res.status(404).json({
        success: false,
        error: 'Location not found'
      });
    }
    res.json({
      success: true,
      message: 'Location deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 