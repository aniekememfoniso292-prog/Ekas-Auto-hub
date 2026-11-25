const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, 
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '10d' }
  );
};


exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, error: "User already exists" });
    }
    const user = await User.create({ name, email, password });

    const token = generateToken(user);
    
    res.status(201).json({ success: true, message: "Registration successful", token, user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: "Provide email and password" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid Credentials" });
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid Credentials" });
    }
    
    const token = generateToken(user);

    res.status(200).json({ success: true, message: "Logged in successfully!", token, user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,} 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};