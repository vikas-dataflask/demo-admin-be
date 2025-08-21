const express = require('express');
const router = express.Router();
const {
  createEngineeringDiscipline,
  getAllEngineeringDisciplines,
  getEngineeringDisciplineById,
  updateEngineeringDiscipline,
  deleteEngineeringDiscipline
} = require('../controllers/engineeringDiscipline.controller');
const EngineeringDiscipline = require('../models/EngineeringDiscipline');

// Routes
router.post('/', createEngineeringDiscipline);
router.get('/', getAllEngineeringDisciplines);
router.get('/:id', getEngineeringDisciplineById);
router.put('/:id', updateEngineeringDiscipline);
router.delete('/:id', deleteEngineeringDiscipline);

// Special endpoint for product comparison
router.get('/comparison/list', async (req, res) => {
  try {
    // Get all engineering disciplines directly from the model
    const disciplines = await EngineeringDiscipline.find().sort({ name: 1 });
    
    // Return in the format expected by clientPanel
    res.json({
      success: true,
      data: disciplines,
      message: 'Engineering disciplines fetched successfully for product comparison'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 