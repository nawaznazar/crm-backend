const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

exports.register = async (req, res, next) => {
  try {
    const { username, password, role = 'agent' } = req.body;
    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ message: 'Username exists' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ username, passwordHash, role });
    res.status(201).json({ id: user._id, username: user.username, role: user.role });
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, role: user.role });
  } catch (e) { next(e); }
};
