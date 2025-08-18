const express = require('express');
const router = express.Router();
const {
  createEngineeringSubCategory,
  getAllEngineeringSubCategories,
  getSubCategoriesByDiscipline,
  getEngineeringSubCategoryById,
  updateEngineeringSubCategory,
  deleteEngineeringSubCategory
} = require('../controllers/engineeringSubCategory.controller');
const EngineeringSubCategory = require('../models/EngineeringSubCategory');

// Routes - Put specific routes before parameterized routes
router.post('/', createEngineeringSubCategory);
router.get('/', getAllEngineeringSubCategories);
router.get('/discipline/:disciplineId', getSubCategoriesByDiscipline);
router.get('/flat', getAllEngineeringSubCategories); // Flat list for forms

// Test endpoint to check subcategories data
router.get('/test-data', async (req, res) => {
  try {
    console.log('🧪 Testing EngineeringSubCategory data...');
    
    const count = await EngineeringSubCategory.countDocuments();
    console.log(`📊 Total EngineeringSubCategory records: ${count}`);
    
    if (count > 0) {
      const sampleSubCategory = await EngineeringSubCategory.findOne()
        .populate('discipline_id');
      
      console.log('📋 Sample subcategory:', {
        id: sampleSubCategory._id,
        name: sampleSubCategory.name,
        discipline: sampleSubCategory.discipline_id?.name,
        description: sampleSubCategory.description,
        createdAt: sampleSubCategory.createdAt
      });
    }
    
    res.json({
      success: true,
      data: {
        totalSubCategories: count,
        message: count > 0 ? 'EngineeringSubCategory data found' : 'No EngineeringSubCategory data found'
      }
    });
    
  } catch (error) {
    console.error('❌ Error testing EngineeringSubCategory data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Special endpoint for product comparison (must come before /:id route)
router.get('/comparison/list', async (req, res) => {
  try {
    console.log('🔄 Fetching engineering subcategories for comparison...');
    
    // Get all engineering subcategories directly from the model
    const subCategories = await EngineeringSubCategory.find()
      .populate('discipline_id')
      .sort({ name: 1 });
    
    console.log(`✅ Found ${subCategories.length} subcategories`);
    
    // Return in the format expected by clientPanel
    res.json({
      success: true,
      data: subCategories,
      message: 'Engineering subcategories fetched successfully for product comparison'
    });
  } catch (error) {
    console.error('❌ Error fetching subcategories:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Parameterized routes (must come after specific routes)
router.get('/:id', getEngineeringSubCategoryById);
router.put('/:id', updateEngineeringSubCategory);
router.delete('/:id', deleteEngineeringSubCategory);

module.exports = router; 