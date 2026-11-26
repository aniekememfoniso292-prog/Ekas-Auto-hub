const express = require('express');
const router = express.Router();
const {
  createMessage,
  getMessages,
  updateMessage,
  deleteMessage,
} = require('../controllers/messageControllers');
const { protect, adminOnly } = require('../middlewares/authMiddlewares');


router.post('/', createMessage);
router.get('/', protect, adminOnly, getMessages);
router.put('/:id', protect, adminOnly, updateMessage);
router.delete('/:id', protect, adminOnly, deleteMessage);

module.exports = router;