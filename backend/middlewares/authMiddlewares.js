const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select('-password'); 
  } catch (error) {
    res.status(401).json({ success: false, error: "Not authorized, token failed" });
  }
};


exports.adminRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: "Authentication required" });
    }
    if(!roles.includes(req.user.role)){
      return res.status(403).json({
      success: false,
      error: `User with role '${req.user.role}', Your not allowed here!`
    })
    }
  }
}