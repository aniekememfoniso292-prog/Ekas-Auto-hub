const express = require('express');
const router = express.Router();

const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
} = require('../controllers/carControllers');
const {protect, adminRole} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getCars)
.post(protect, adminRole, createCar);

router.route('/:id')
.get(getCarById)
.put(protect, adminRole, updateCar)
.delete(protect, adminRole, deleteCar);

module.exports = router
