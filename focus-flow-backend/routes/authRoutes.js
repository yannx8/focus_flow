const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
// REGISTER CLOUD ACCOUNT ROUTE
router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if(!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }
    const existingUser = await UserModel.getByEmail(email);
    if(existingUser) {
      return res.status(400).json({ success: false, message: 'Cloud account email already exists.' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await UserModel.create(email, hashedPassword);
    res.status(201).json({ success: true, message: 'Cloud account created successfully', data: newUser });
  } catch(error) {
    next(error);
  }
});
// LOGIN CLOUD ACCOUNT ROUTE
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if(!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }
    const user = await UserModel.getByEmail(email);
    if(!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.status(200).json({
      success: true, message: 'Login successful', token, user: {
        id: user.id,
        email: user.email
      }
    });
  } catch(error) {
    next(error);
  }
});
module.exports = router;
