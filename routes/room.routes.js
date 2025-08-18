const express = require('express');
const router = express.Router();
const {
  createRoom,
  getAllRooms,
  getRoomsFlat,
  getRoomsByBuildingType,
  getRoomsByBuildingTypeAlt,
  getRoomsByFloor,
  getRoomById,
  updateRoom,
  deleteRoom
} = require('../controllers/room.controller');

// Routes
router.post('/', createRoom);
router.get('/', getAllRooms);
router.get('/flat', getRoomsFlat);
router.get('/building-type/:buildingTypeId', getRoomsByBuildingType);
router.get('/by-building-type/:buildingTypeId', getRoomsByBuildingTypeAlt);
router.get('/floor/:floorId', getRoomsByFloor);
router.get('/:id', getRoomById);
router.put('/:id', updateRoom);
router.delete('/:id', deleteRoom);

module.exports = router; 