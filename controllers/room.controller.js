const Room = require('../models/Room');
const Floor = require('../models/Floor');
const BuildingType = require('../models/BuildingType');

/**
 * @desc    Create a new room
 * @route   POST /api/rooms
 * @access  Public
 */
const createRoom = async (req, res) => {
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
      
      if (buildingType.category_id && buildingType.category_id.toString() !== building_category_id) {
        return res.status(400).json({
          success: false,
          error: 'Building Type does not belong to the specified Category'
        });
      }
    }
    
    const room = await Room.create(req.body);
    const populatedRoom = await Room.findById(room._id)
      .populate('building_type_id')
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
};

/**
 * @desc    Get all rooms (hierarchical or filtered)
 * @route   GET /api/rooms
 * @access  Public
 */
const getAllRooms = async (req, res) => {
  try {
    const { building_type_id, floor_id } = req.query;
    
    // If building_type_id is provided, return filtered rooms
    if (building_type_id) {
      const rooms = await Room.find({ building_type_id })
        .populate('building_type_id')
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
        .populate('floor_id')
        .sort({ createdAt: 1 });
      return res.json({
        success: true,
        data: rooms
      });
    }
    
    // Otherwise, return hierarchical structure
    const buildingTypes = await BuildingType.find().sort({ createdAt: 1 });
    
    // Build hierarchical structure
    const groupedData = [];
    
    for (const buildingType of buildingTypes) {
      const floors = await Floor.find({ building_type_id: buildingType._id }).sort({ createdAt: 1 });
      
      for (const floor of floors) {
        const rooms = await Room.find({ floor_id: floor._id })
          .select('room_name _id typical_usage typical_area_sqm occupancy_density')
          .sort({ createdAt: 1 });
        
        if (rooms.length > 0) {
          groupedData.push({
            building_type: {
              name: buildingType.name,
              _id: buildingType._id,
              description: buildingType.description
            },
            floor: {
              floor_name: floor.floor_name,
              _id: floor._id,
              typical_usage: floor.typical_usage,
              floor_area_sqm: floor.floor_area_sqm
            },
            rooms: rooms
          });
        }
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
};

/**
 * @desc    Get all rooms as flat list
 * @route   GET /api/rooms/flat
 * @access  Public
 */
const getRoomsFlat = async (req, res) => {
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
};

/**
 * @desc    Get rooms by building type
 * @route   GET /api/rooms/building-type/:buildingTypeId
 * @access  Public
 */
const getRoomsByBuildingType = async (req, res) => {
  try {
    const { buildingTypeId } = req.params;
    const rooms = await Room.find({ building_type_id: buildingTypeId })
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
};

/**
 * @desc    Get rooms by building type (alternative endpoint)
 * @route   GET /api/rooms/by-building-type/:buildingTypeId
 * @access  Public
 */
const getRoomsByBuildingTypeAlt = async (req, res) => {
  try {
    const { buildingTypeId } = req.params;
    const rooms = await Room.find({ building_type_id: buildingTypeId })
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
};

/**
 * @desc    Get rooms by floor
 * @route   GET /api/rooms/floor/:floorId
 * @access  Public
 */
const getRoomsByFloor = async (req, res) => {
  try {
    const rooms = await Room.find({ floor_id: req.params.floorId })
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
};

/**
 * @desc    Get single room by ID
 * @route   GET /api/rooms/:id
 * @access  Public
 */
const getRoomById = async (req, res) => {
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
};

/**
 * @desc    Update room
 * @route   PUT /api/rooms/:id
 * @access  Public
 */
const updateRoom = async (req, res) => {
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
};

/**
 * @desc    Delete room
 * @route   DELETE /api/rooms/:id
 * @access  Public
 */
const deleteRoom = async (req, res) => {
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
};

module.exports = {
  createRoom,
  getAllRooms,
  getRoomsFlat,
  getRoomsByBuildingType,
  getRoomsByBuildingTypeAlt,
  getRoomsByFloor,
  getRoomById,
  updateRoom,
  deleteRoom
}; 