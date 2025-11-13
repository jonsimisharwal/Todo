import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ErrorLog from '../models/ErrorLog.js';

export const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ error: 'Not authorized, no token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ error: 'User not found' });
    }

    next();
  } catch (error) {
    await ErrorLog.create({
      message: error.message,
      stack: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 401
    });
    res.status(401).json({ error: 'Not authorized, token failed' });
  }
};