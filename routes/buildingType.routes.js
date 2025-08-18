const express = require('express');
const router = express.Router();
const {
  createBuildingType,
  getAllBuildingTypes,
  getBuildingTypesFlat,
  getBuildingTypesByCategory,
  getBuildingTypeById,
  updateBuildingType,
  deleteBuildingType
} = require('../controllers/buildingType.controller');

// Routes
router.post('/', createBuildingType);
router.get('/', getAllBuildingTypes);
router.get('/flat', getBuildingTypesFlat);
router.get('/category/:categoryId', getBuildingTypesByCategory);
router.get('/:id', getBuildingTypeById);
router.put('/:id', updateBuildingType);
router.delete('/:id', deleteBuildingType);

module.exports = router; 