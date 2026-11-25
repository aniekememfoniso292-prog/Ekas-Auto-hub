const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productsControllers');
const {protect, adminRole} = require("../middlewares/authMiddlewares");

router.route('/')
.get(getProducts)
.post(protect, adminRole, createProduct);

router.route('/:id')
.get(getProductById)
.put(protect, adminRole, updateProduct)
.delete(protect, adminRole, deleteProduct);

module.exports = router
