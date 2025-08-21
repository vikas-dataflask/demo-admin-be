const express = require('express');
const router = express.Router();
const {
  createFloor,
  getAllFloors,
  getFloorsFlat,
  getFloorsByBuildingType,
  getFloorById,
  updateFloor,
  deleteFloor
} = require('../controllers/floor.controller');

// Routes
router.post('/', createFloor);
router.get('/', getAllFloors);
router.get('/flat', getFloorsFlat);
router.get('/building-type/:buildingTypeId', getFloorsByBuildingType);
router.get('/:id', getFloorById);
router.put('/:id', updateFloor);
router.delete('/:id', deleteFloor);

module.exports = router; 