import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../config.js';

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader)
      return res.status(401).json({ error: 'Access denied. No token provided.' });

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }
};
