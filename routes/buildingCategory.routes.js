const express = require('express');
const router = express.Router();
const {
  createBuildingCategory,
  getAllBuildingCategories,
  getBuildingCategoryById,
  updateBuildingCategory,
  deleteBuildingCategory
} = require('../controllers/buildingCategory.controller');

// Routes
router.post('/', createBuildingCategory);
router.get('/', getAllBuildingCategories);
router.get('/:id', getBuildingCategoryById);
router.put('/:id', updateBuildingCategory);
router.delete('/:id', deleteBuildingCategory);

module.exports = router; 