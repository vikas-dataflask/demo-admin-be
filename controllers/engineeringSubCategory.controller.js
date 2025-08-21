const EngineeringSubCategory = require('../models/EngineeringSubCategory');
const EngineeringDiscipline = require('../models/EngineeringDiscipline');

/**
 * @desc    Create a new engineering subcategory
 * @route   POST /api/engineering-subcategories
 * @access  Public
 */
const createEngineeringSubCategory = async (req, res) => {
  try {
    const { discipline_id, name } = req.body;
    
    // Validate required fields
    if (!discipline_id) {
      return res.status(400).json({
        success: false,
        error: 'Engineering Discipline is required'
      });
    }
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'SubCategory Name is required'
      });
    }
    
    // Validate that the discipline exists
    const discipline = await EngineeringDiscipline.findById(discipline_id);
    if (!discipline) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Engineering Discipline ID'
      });
    }
    
    const subcategory = await EngineeringSubCategory.create(req.body);
    const populatedSubcategory = await EngineeringSubCategory.findById(subcategory._id)
      .populate('discipline_id');
    res.status(201).json({
      success: true,
      data: populatedSubcategory
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get all engineering subcategories
 * @route   GET /api/engineering-subcategories
 * @access  Public
 */
const getAllEngineeringSubCategories = async (req, res) => {
  try {
    const { discipline_id } = req.query;
    
    // Build query object
    const query = {};
    if (discipline_id) {
      query.discipline_id = discipline_id;
    }
    
    const subcategories = await EngineeringSubCategory.find(query)
      .populate('discipline_id')
      .sort({ name: 1 });
    res.json({
      success: true,
      data: subcategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get engineering subcategories by discipline
 * @route   GET /api/engineering-subcategories/discipline/:disciplineId
 * @access  Public
 */
const getSubCategoriesByDiscipline = async (req, res) => {
  try {
    const subcategories = await EngineeringSubCategory.find({ discipline_id: req.params.disciplineId })
      .populate('discipline_id')
      .sort({ name: 1 });
    res.json({
      success: true,
      data: subcategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get single engineering subcategory by ID
 * @route   GET /api/engineering-subcategories/:id
 * @access  Public
 */
const getEngineeringSubCategoryById = async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findById(req.params.id)
      .populate('discipline_id');
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Update engineering subcategory
 * @route   PUT /api/engineering-subcategories/:id
 * @access  Public
 */
const updateEngineeringSubCategory = async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('discipline_id');
    
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Delete engineering subcategory
 * @route   DELETE /api/engineering-subcategories/:id
 * @access  Public
 */
const deleteEngineeringSubCategory = async (req, res) => {
  try {
    const subcategory = await EngineeringSubCategory.findByIdAndDelete(req.params.id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        error: 'Engineering subcategory not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering subcategory deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  createEngineeringSubCategory,
  getAllEngineeringSubCategories,
  getSubCategoriesByDiscipline,
  getEngineeringSubCategoryById,
  updateEngineeringSubCategory,
  deleteEngineeringSubCategory
}; 