const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  cancelOrder,
} = require('../controllers/orderControllers');
const { protect, adminOnly } = require('../middlewares/authMiddlewares');


router.post('/', createOrder);


router.get('/', protect, adminOnly, getOrders);
router.put('/:id', protect, adminOnly, updateOrderStatus);
router.patch('/:id/cancel', protect, adminOnly, cancelOrder);

module.exports = router;