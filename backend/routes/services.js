const express = require('express');
const router = express.Router();
const {
    getServices,
    getServiceById,
    createService,
    updateService,
    deleteService
} = require('../controllers/servicesControllers');
const {protect, adminRole} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getServices)
.post(protect, adminRole, createService);

router.route('/:id')
.get(getServiceById)
.put(protect, adminRole, updateService)
.delete(protect, adminRole, deleteService);


module.exports = router