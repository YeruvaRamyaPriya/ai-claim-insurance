const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) throw new Error();
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const staticUsers = [
      { _id: '1', id: '1', name: 'Admin User', email: 'admin@insurance.com', role: 'admin' },
      { _id: '2', id: '2', name: 'John Doe', email: 'john@example.com', role: 'user' },
      { _id: '3', id: '3', name: 'Jane Smith', email: 'jane@example.com', role: 'user' }
    ];
    
    const staticUser = staticUsers.find(u => u.id === decoded.id);
    if (staticUser) {
      req.user = staticUser;
      req.token = token;
      return next();
    }
    
    const user = await User.findById(decoded.id);
    if (!user) throw new Error();
    
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Please authenticate' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' });
  }
  next();
};
