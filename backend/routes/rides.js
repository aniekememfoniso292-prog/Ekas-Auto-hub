const express = require('express');
const router = express.Router();
const {
  getRides,
  getRideById,
  createRide,
  updateRide,
  setRideStatus,
  deleteRide,
} = require('../controllers/rideControllers');
const { protect, adminOnly } = require('../middlewares/authMiddlewares');

router.route('/')
  .get(protect, getRides)
  .post(protect, createRide);

router.route('/:id')
  .get(protect, getRideById)
  .put(protect, updateRide)
  .delete(protect, adminOnly, deleteRide);


router.patch('/:id/status', protect, adminOnly, setRideStatus);

module.exports = router;