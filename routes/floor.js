const express = require('express');
const router = express.Router();
const Floor = require('../models/Floor');
const BuildingType = require('../models/BuildingType');

// Create new floor
router.post('/', async (req, res) => {
  try {
    const { building_type_id, building_category_id } = req.body;
    
    // Validate required fields
    if (!building_type_id) {
      return res.status(400).json({
        success: false,
        error: 'Building Type is required'
      });
    }
    
    // Validate that the building type exists
    const buildingType = await BuildingType.findById(building_type_id);
    if (!buildingType) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Building Type ID'
      });
    }
    
    // Validate that the building type belongs to the category (if provided)
    if (building_category_id) {
      // Note: This validation assumes building types have a category_id field
      // You may need to adjust this based on your actual schema
      if (buildingType.category_id && buildingType.category_id.toString() !== building_category_id) {
        return res.status(400).json({
          success: false,
          error: 'Building Type does not belong to the specified Category'
        });
      }
    }
    
    // Extract buildingCategory from building_type_id if not provided
    let buildingCategory = req.body.buildingCategory;
    if (!buildingCategory && building_type_id) {
      if (buildingType && buildingType.category_id) {
        buildingCategory = buildingType.category_id;
      }
    }

    const floorData = {
      ...req.body,
      buildingCategory: buildingCategory
    };

    const floor = await Floor.create(floorData);
    const populatedFloor = await Floor.findById(floor._id)
      .populate('building_type_id')
      .populate('buildingCategory');
    res.status(201).json({
      success: true,
      data: populatedFloor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all floors grouped by building type (for display)
router.get('/', async (req, res) => {
  try {
    const { building_type_id } = req.query;
    
    // If building_type_id is provided, return filtered floors
    if (building_type_id) {
      const floors = await Floor.find({ building_type_id })
        .populate('building_type_id')
        .populate('buildingCategory')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: floors
      });
    }
    
    // Otherwise, return hierarchical structure
    const buildingTypes = await BuildingType.find().sort({ createdAt: 1 });
    
    // Build hierarchical structure
    const groupedData = [];
    
    for (const buildingType of buildingTypes) {
              const floors = await Floor.find({ building_type_id: buildingType._id })
          .select('floor_name _id typical_usage floor_area_sqm buildingCategory')
          .populate('buildingCategory')
          .sort({ createdAt: 1 }); // Maintain insertion order instead of alphabetical
      
      if (floors.length > 0) {
        groupedData.push({
          building_type: {
            name: buildingType.name,
            _id: buildingType._id,
            description: buildingType.description
          },
          floors: floors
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

// Get all floors as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const floors = await Floor.find().populate('building_type_id').populate('buildingCategory').sort({ createdAt: 1 });
    res.json({
      success: true,
      data: floors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get floors by building type (keeping for backward compatibility)
router.get('/building/:buildingTypeId', async (req, res) => {
  try {
    const floors = await Floor.find({ building_type_id: req.params.buildingTypeId })
      .populate('building_type_id')
      .sort({ createdAt: 1 }); // Maintain insertion order
    res.json({
      success: true,
      data: floors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single floor
router.get('/:id', async (req, res) => {
  try {
    const floor = await Floor.findById(req.params.id).populate('building_type_id');
    if (!floor) {
      return res.status(404).json({
        success: false,
        error: 'Floor not found'
      });
    }
    res.json({
      success: true,
      data: floor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update floor
router.put('/:id', async (req, res) => {
  try {
    const floor = await Floor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('building_type_id');
    if (!floor) {
      return res.status(404).json({
        success: false,
        error: 'Floor not found'
      });
    }
    res.json({
      success: true,
      data: floor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete floor
router.delete('/:id', async (req, res) => {
  try {
    const floor = await Floor.findByIdAndDelete(req.params.id);
    if (!floor) {
      return res.status(404).json({
        success: false,
        error: 'Floor not found'
      });
    }
    res.json({
      success: true,
      message: 'Floor deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 