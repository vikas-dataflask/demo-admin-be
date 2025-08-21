const EngineeringDiscipline = require('../models/EngineeringDiscipline');

/**
 * @desc    Create a new engineering discipline
 * @route   POST /api/engineering-disciplines
 * @access  Public
 */
const createEngineeringDiscipline = async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.create(req.body);
    res.status(201).json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get all engineering disciplines
 * @route   GET /api/engineering-disciplines
 * @access  Public
 */
const getAllEngineeringDisciplines = async (req, res) => {
  try {
    const disciplines = await EngineeringDiscipline.find().sort({ name: 1 });
    res.json({
      success: true,
      data: disciplines
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Get single engineering discipline by ID
 * @route   GET /api/engineering-disciplines/:id
 * @access  Public
 */
const getEngineeringDisciplineById = async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findById(req.params.id);
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Update engineering discipline
 * @route   PUT /api/engineering-disciplines/:id
 * @access  Public
 */
const updateEngineeringDiscipline = async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      data: discipline
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * @desc    Delete engineering discipline
 * @route   DELETE /api/engineering-disciplines/:id
 * @access  Public
 */
const deleteEngineeringDiscipline = async (req, res) => {
  try {
    const discipline = await EngineeringDiscipline.findByIdAndDelete(req.params.id);
    if (!discipline) {
      return res.status(404).json({
        success: false,
        error: 'Engineering discipline not found'
      });
    }
    res.json({
      success: true,
      message: 'Engineering discipline deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  createEngineeringDiscipline,
  getAllEngineeringDisciplines,
  getEngineeringDisciplineById,
  updateEngineeringDiscipline,
  deleteEngineeringDiscipline
}; 