const express = require('express');
const router = express.Router();
const {
    getServices,
    getServiceById,
    createService,
    updateService,
    deleteService
} = require('../controllers/servicesControllers');
const {protect, adminOnly} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getServices)
.post(protect, adminOnly, createService);

router.route('/:id')
.get(getServiceById)
.put(protect, adminOnly, updateService)
.delete(protect, adminOnly, deleteService);


module.exports = router