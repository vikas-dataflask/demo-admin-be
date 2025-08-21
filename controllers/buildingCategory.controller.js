const BuildingCategory = require('../models/BuildingCategory');

/**
 * @desc    Create a new building category
 * @route   POST /api/building-categories
 * @access  Public
 */
const createBuildingCategory = async (req, res) => {
  try {
    const category = await BuildingCategory.create(req.body);
    res.status(201).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get all building categories
 * @route   GET /api/building-categories
 * @access  Public
 */
const getAllBuildingCategories = async (req, res) => {
  try {
    const categories = await BuildingCategory.find().sort({ name: 1 });
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get single building category by ID
 * @route   GET /api/building-categories/:id
 * @access  Public
 */
const getBuildingCategoryById = async (req, res) => {
  try {
    const category = await BuildingCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Update building category
 * @route   PUT /api/building-categories/:id
 * @access  Public
 */
const updateBuildingCategory = async (req, res) => {
  try {
    const category = await BuildingCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Delete building category
 * @route   DELETE /api/building-categories/:id
 * @access  Public
 */
const deleteBuildingCategory = async (req, res) => {
  try {
    const category = await BuildingCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Building category not found'
      });
    }
    res.json({
      success: true,
      message: 'Building category deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  createBuildingCategory,
  getAllBuildingCategories,
  getBuildingCategoryById,
  updateBuildingCategory,
  deleteBuildingCategory
}; 