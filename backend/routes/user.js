const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
  getUsers,
  setRole,
  deleteUser,
} = require('../controllers/user');
const { protect, adminOnly } = require('../middlewares/authMiddlewares');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);

// Admin only
router.get('/', protect, adminOnly, getUsers);
router.put('/:id/role', protect, adminOnly, setRole);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;