const User = require('../models/User');
const jwt = require('jsonwebtoken');

const staticUsers = [
  { id: '1', name: 'Admin User', email: 'admin@insurance.com', password: 'admin123', role: 'admin' },
  { id: '2', name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'user' },
  { id: '3', name: 'Jane Smith', email: 'jane@example.com', password: 'password123', role: 'user' }
];

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const user = new User({ name, email, password, phone, role: role || 'user' });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      message: 'Registration successful',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const staticUser = staticUsers.find(u => u.email === email && u.password === password);
    if (staticUser) {
      const token = jwt.sign({ id: staticUser.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        user: { id: staticUser.id, name: staticUser.name, email: staticUser.email, role: staticUser.role },
        token
      });
    }
    
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getProfile = async (req, res) => {
  const staticUsers = [
    { id: '1', name: 'Admin User', email: 'admin@insurance.com', role: 'admin' },
    { id: '2', name: 'John Doe', email: 'john@example.com', role: 'user' },
    { id: '3', name: 'Jane Smith', email: 'jane@example.com', role: 'user' }
  ];
  
  const staticUser = staticUsers.find(u => u.id === req.user.id);
  if (staticUser) {
    return res.json({ user: staticUser });
  }
  
  res.json({ user: req.user });
};
