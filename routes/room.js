const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const Floor = require('../models/Floor');
const BuildingType = require('../models/BuildingType');

// Create new room
router.post('/', async (req, res) => {
  try {
    const { building_type_id, floor_id, building_category_id } = req.body;
    
    // Validate required fields
    if (!building_type_id || !floor_id) {
      return res.status(400).json({
        success: false,
        error: 'Building Type and Floor are required'
      });
    }
    
    // Validate that the floor belongs to the building type
    const floor = await Floor.findById(floor_id).populate('building_type_id');
    if (!floor) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Floor ID'
      });
    }
    
    if (floor.building_type_id._id.toString() !== building_type_id) {
      return res.status(400).json({
        success: false,
        error: 'Floor does not belong to the specified Building Type'
      });
    }
    
    // Validate that the building type belongs to the category (if provided)
    if (building_category_id) {
      const buildingType = await BuildingType.findById(building_type_id);
      if (!buildingType) {
        return res.status(400).json({
          success: false,
          error: 'Invalid Building Type ID'
        });
      }
      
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
      const buildingType = await BuildingType.findById(building_type_id);
      if (buildingType && buildingType.category_id) {
        buildingCategory = buildingType.category_id;
      }
    }

    const roomData = {
      ...req.body,
      buildingCategory: buildingCategory
    };

    const room = await Room.create(roomData);
    const populatedRoom = await Room.findById(room._id)
      .populate('building_type_id')
      .populate('buildingCategory')
      .populate('floor_id');
    res.status(201).json({
      success: true,
      data: populatedRoom
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all rooms grouped by floor and building type (for display)
router.get('/', async (req, res) => {
  try {
    const { building_type_id, floor_id } = req.query;
    
    // If building_type_id is provided, return filtered rooms
    if (building_type_id) {
      const rooms = await Room.find({ building_type_id })
        .populate('building_type_id')
        .populate('buildingCategory')
        .populate('floor_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: rooms
      });
    }
    
    // If floor_id is provided, return filtered rooms
    if (floor_id) {
      const rooms = await Room.find({ floor_id })
        .populate('building_type_id')
        .populate('buildingCategory')
        .populate('floor_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: rooms
      });
    }
    
    // Otherwise, return hierarchical structure
    const floors = await Floor.find()
      .populate('building_type_id')
      .sort({ createdAt: 1 });
    
    // Build hierarchical structure
    const groupedData = [];
    
    for (const floor of floors) {
      const rooms = await Room.find({
        floor_id: floor._id,
        building_type_id: floor.building_type_id._id
      })
        .select('name _id typical_area_sqm occupancy_density ventilation_type daylight_requirement')
        .sort({ createdAt: 1 }); // Maintain insertion order instead of alphabetical
      
      if (rooms.length > 0) {
        groupedData.push({
          building_type: {
            name: floor.building_type_id.name,
            _id: floor.building_type_id._id
          },
          floor_name: floor.floor_name,
          floor_id: floor._id,
          rooms: rooms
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

// Get all rooms as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate('building_type_id')
      .populate('floor_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: rooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get rooms by building type (keeping for backward compatibility)
router.get('/building/:buildingTypeId', async (req, res) => {
  try {
    const rooms = await Room.find({ building_type_id: req.params.buildingTypeId })
      .populate('building_type_id')
      .populate('floor_id')
      .sort({ createdAt: 1 }); // Maintain insertion order
    res.json({
      success: true,
      data: rooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get rooms by building type for engineering design form (no floor dependency)
router.get('/engineering-design/:buildingTypeId', async (req, res) => {
  try {
    const rooms = await Room.find({ building_type_id: req.params.buildingTypeId })
      .populate('building_type_id')
      .populate('floor_id')
      .select('name _id typical_area_sqm occupancy_density ventilation_type daylight_requirement building_type_id floor_id')
      .sort({ name: 1 }); // Sort alphabetically by room name
    
    // Transform data to include floor information but not require it for filtering
    const transformedRooms = rooms.map(room => ({
      _id: room._id,
      name: room.name,
      typical_area_sqm: room.typical_area_sqm,
      occupancy_density: room.occupancy_density,
      ventilation_type: room.ventilation_type,
      daylight_requirement: room.daylight_requirement,
      building_type_id: room.building_type_id,
      floor_id: room.floor_id,
      floor_name: room.floor_id ? room.floor_id.floor_name : 'Unknown Floor'
    }));

    res.json({
      success: true,
      data: transformedRooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get rooms by floor (keeping for backward compatibility)
router.get('/floor/:floorId', async (req, res) => {
  try {
    const rooms = await Room.find({ floor_id: req.params.floorId })
      .populate('building_type_id')
      .populate('floor_id')
      .sort({ createdAt: 1 }); // Maintain insertion order
    res.json({
      success: true,
      data: rooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single room
router.get('/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('building_type_id')
      .populate('floor_id');
    if (!room) {
      return res.status(404).json({
        success: false,
        error: 'Room not found'
      });
    }
    res.json({
      success: true,
      data: room
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update room
router.put('/:id', async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('building_type_id')
      .populate('floor_id');
    if (!room) {
      return res.status(404).json({
        success: false,
        error: 'Room not found'
      });
    }
    res.json({
      success: true,
      data: room
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete room
router.delete('/:id', async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      return res.status(404).json({
        success: false,
        error: 'Room not found'
      });
    }
    res.json({
      success: true,
      message: 'Room deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 