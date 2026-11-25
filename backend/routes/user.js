const express = require('express');
const Router = express.Router();
const { registerUser, loginUser } = require('../controllers/user');

Router.post("/register", registerUser)
Router.post("/login", loginUser)

module.exports = Router;