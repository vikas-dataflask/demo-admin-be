const express = require('express');
const router = express.Router();
const ProductCapacity = require('../models/ProductCapacity');
const Product = require('../models/Product');

// Create new product capacity
router.post('/', async (req, res) => {
  try {
    const { capacity_value, unit, description, product_id, discipline_id, sub_category_id } = req.body;
    
    // Validate required fields
    if (!capacity_value || !product_id) {
      return res.status(400).json({
        success: false,
        error: 'Capacity value and product ID are required.'
      });
    }
    
    // Check for duplicate capacity for the same product
    const existingCapacity = await ProductCapacity.findOne({
      product_id,
      capacity_value: capacity_value.trim()
    });
    
    if (existingCapacity) {
      return res.status(400).json({
        success: false,
        error: `Capacity '${capacity_value}' already exists for this product.`
      });
    }
    
    // Create the capacity with hierarchy context
    const capacityData = {
      capacity_value: capacity_value.trim(),
      unit: unit || null,
      description: description || null,
      product_id,
      discipline_id: discipline_id || null,
      sub_category_id: sub_category_id || null
    };
    
    const productCapacity = await ProductCapacity.create(capacityData);
    const populatedCapacity = await ProductCapacity.findById(productCapacity._id)
      .populate('product_id')
      .populate('discipline_id')
      .populate('sub_category_id');
    
    res.status(201).json({
      success: true,
      data: populatedCapacity,
      message: `Capacity '${capacity_value}' added successfully!`
    });
  } catch (error) {
    console.error('Error creating product capacity:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all product capacities (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { product_id } = req.query;
    
    // If product_id is provided, return filtered capacities
    if (product_id) {
      const capacities = await ProductCapacity.find({ product_id })
        .populate('product_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: capacities
      });
    }
    
    // Otherwise, return all capacities
    const capacities = await ProductCapacity.find()
      .populate('product_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: capacities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all capacities as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const capacities = await ProductCapacity.find()
      .populate('product_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: capacities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get product capacity by ID
router.get('/:id', async (req, res) => {
  try {
    const capacity = await ProductCapacity.findById(req.params.id)
      .populate('product_id');
    if (!capacity) {
      return res.status(404).json({
        success: false,
        error: 'Product capacity not found'
      });
    }
    res.json({
      success: true,
      data: capacity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update product capacity
router.put('/:id', async (req, res) => {
  try {
    const capacity = await ProductCapacity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('product_id');
    
    if (!capacity) {
      return res.status(404).json({
        success: false,
        error: 'Product capacity not found'
      });
    }
    res.json({
      success: true,
      data: capacity
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Product capacity with this rating already exists for this product.'
      });
    }
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete product capacity
router.delete('/:id', async (req, res) => {
  try {
    const capacity = await ProductCapacity.findByIdAndDelete(req.params.id);
    if (!capacity) {
      return res.status(404).json({
        success: false,
        error: 'Product capacity not found'
      });
    }
    res.json({
      success: true,
      message: 'Product capacity deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 