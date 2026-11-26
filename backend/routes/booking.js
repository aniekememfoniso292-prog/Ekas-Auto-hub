const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingControllers');
const { protect, adminOnly } = require('../middlewares/authMiddlewares');


router.post('/', createBooking);
router.get('/', protect, adminOnly, getBookings);
router.put('/:id', protect, adminOnly, updateBookingStatus);
router.delete('/:id', protect, adminOnly, deleteBooking);

module.exports = router;