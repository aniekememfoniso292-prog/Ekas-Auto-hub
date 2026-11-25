const express = require('express');
const router = express.Router();
const {
    getRides,
    getRideById,
    createRide,
    updateRide,
    deleteRide
} = require('../controllers/rideControllers');
const {protect, adminRole} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getRides)
.post(protect, adminRole, createRide);

router.route('/:id')
.get(getRideById)
.put(protect, adminRole, updateRide)
.delete(protect, adminRole, deleteRide);


module.exports = router
