const Message = require('../models/Message');
const { sendError } = require('../lib/helpers');


exports.createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const saved = await Message.create({ name, email, message });
    res.status(201).json({ success: true, data: saved });
  } catch (error) {
    sendError(res, error);
  }
};


exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    sendError(res, error);
  }
};


exports.updateMessage = async (req, res) => {
  try {
    const { read } = req.body;
    const saved = await Message.findByIdAndUpdate(
      req.params.id,
      { read },
      { new: true }
    );
    if (!saved) return res.status(404).json({ success: false, message: 'Message not found' });
    res.status(200).json({ success: true, data: saved });
  } catch (error) {
    sendError(res, error);
  }
};


exports.deleteMessage = async (req, res) => {
  try {
    const saved = await Message.findByIdAndDelete(req.params.id);
    if (!saved) return res.status(404).json({ success: false, message: 'Message not found' });
    res.status(200).json({ success: true, message: 'Message deleted' });
  } catch (error) {
    sendError(res, error);
  }
};