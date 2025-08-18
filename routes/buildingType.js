const express = require('express');
const router = express.Router();
const BuildingType = require('../models/BuildingType');
const BuildingCategory = require('../models/BuildingCategory');

// Create new building type
router.post('/', async (req, res) => {
  try {
    const buildingType = await BuildingType.create(req.body);
    const populatedBuildingType = await BuildingType.findById(buildingType._id).populate('category_id');
    res.status(201).json({
      success: true,
      data: populatedBuildingType
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all building types grouped by category (for display)
router.get('/', async (req, res) => {
  try {
    const { category_id } = req.query;
    
    // If category_id is provided, return filtered building types
    if (category_id) {
      const buildingTypes = await BuildingType.find({ category_id })
        .populate('category_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: buildingTypes
      });
    }
    
    // Otherwise, return hierarchical structure
    const categories = await BuildingCategory.find().sort({ createdAt: 1 });
    
    // Build hierarchical structure
    const groupedData = [];
    
    for (const category of categories) {
      const buildingTypes = await BuildingType.find({ category_id: category._id })
        .select('name _id description')
        .sort({ createdAt: 1 }); // Maintain insertion order instead of alphabetical
      
      groupedData.push({
        category: {
          name: category.name,
          _id: category._id,
          description: category.description
        },
        building_types: buildingTypes
      });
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

// Get all building types as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const buildingTypes = await BuildingType.find().populate('category_id').sort({ createdAt: 1 });
    res.json({
      success: true,
      data: buildingTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get building types by category (keeping for backward compatibility)
router.get('/category/:categoryId', async (req, res) => {
  try {
    const buildingTypes = await BuildingType.find({ category_id: req.params.categoryId })
      .populate('category_id')
      .sort({ createdAt: 1 }); // Maintain insertion order
    res.json({
      success: true,
      data: buildingTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get building type with detailed level and room mapping
router.get('/:id/levels', async (req, res) => {
  try {
    const buildingType = await BuildingType.findById(req.params.id)
      .populate('category_id')
      .select('name description levels metadata');
    
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }

    res.json({
      success: true,
      data: buildingType
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all rooms for a specific building type
router.get('/:id/rooms', async (req, res) => {
  try {
    const buildingType = await BuildingType.findById(req.params.id)
      .select('name levels');
    
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }

    // Extract all rooms from all levels
    const allRooms = [];
    buildingType.levels.forEach(level => {
      level.rooms.forEach(room => {
        allRooms.push({
          ...room.toObject(),
          levelName: level.levelName,
          level_number: level.level_number
        });
      });
    });

    res.json({
      success: true,
      data: {
        buildingType: buildingType.name,
        totalRooms: allRooms.length,
        rooms: allRooms
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get rooms for a specific level of a building type
router.get('/:id/levels/:levelName/rooms', async (req, res) => {
  try {
    const buildingType = await BuildingType.findById(req.params.id)
      .select('name levels');
    
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }

    const level = buildingType.levels.find(l => 
      l.levelName.toLowerCase() === req.params.levelName.toLowerCase()
    );

    if (!level) {
      return res.status(404).json({
        success: false,
        error: 'Level not found'
      });
    }

    res.json({
      success: true,
      data: {
        buildingType: buildingType.name,
        level: level.levelName,
        totalRooms: level.rooms.length,
        rooms: level.rooms
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single building type
router.get('/:id', async (req, res) => {
  try {
    const buildingType = await BuildingType.findById(req.params.id).populate('category_id');
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }
    res.json({
      success: true,
      data: buildingType
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update building type
router.put('/:id', async (req, res) => {
  try {
    const buildingType = await BuildingType.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('category_id');
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }
    res.json({
      success: true,
      data: buildingType
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete building type
router.delete('/:id', async (req, res) => {
  try {
    const buildingType = await BuildingType.findByIdAndDelete(req.params.id);
    if (!buildingType) {
      return res.status(404).json({
        success: false,
        error: 'Building type not found'
      });
    }
    res.json({
      success: true,
      message: 'Building type deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 