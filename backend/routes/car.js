const express = require('express');
const router = express.Router();

const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
} = require('../controllers/carControllers');
const {protect, adminOnly} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getCars)
.post(protect, adminOnly, createCar);

router.route('/:id')
.get(getCarById)
.put(protect, adminOnly, updateCar)
.delete(protect, adminOnly, deleteCar);

module.exports = router
