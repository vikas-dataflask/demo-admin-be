const BuildingType = require('../models/BuildingType');
const BuildingCategory = require('../models/BuildingCategory');

/**
 * @desc    Create a new building type
 * @route   POST /api/building-types
 * @access  Public
 */
const createBuildingType = async (req, res) => {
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
};

/**
 * @desc    Get all building types (hierarchical or filtered)
 * @route   GET /api/building-types
 * @access  Public
 */
const getAllBuildingTypes = async (req, res) => {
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
        .sort({ createdAt: 1 });
      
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
};

/**
 * @desc    Get all building types as flat list
 * @route   GET /api/building-types/flat
 * @access  Public
 */
const getBuildingTypesFlat = async (req, res) => {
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
};

/**
 * @desc    Get building types by category
 * @route   GET /api/building-types/category/:categoryId
 * @access  Public
 */
const getBuildingTypesByCategory = async (req, res) => {
  try {
    const buildingTypes = await BuildingType.find({ category_id: req.params.categoryId })
      .populate('category_id')
      .sort({ createdAt: 1 });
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
};

/**
 * @desc    Get single building type by ID
 * @route   GET /api/building-types/:id
 * @access  Public
 */
const getBuildingTypeById = async (req, res) => {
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
};

/**
 * @desc    Update building type
 * @route   PUT /api/building-types/:id
 * @access  Public
 */
const updateBuildingType = async (req, res) => {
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
};

/**
 * @desc    Delete building type
 * @route   DELETE /api/building-types/:id
 * @access  Public
 */
const deleteBuildingType = async (req, res) => {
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
};

module.exports = {
  createBuildingType,
  getAllBuildingTypes,
  getBuildingTypesFlat,
  getBuildingTypesByCategory,
  getBuildingTypeById,
  updateBuildingType,
  deleteBuildingType
}; 