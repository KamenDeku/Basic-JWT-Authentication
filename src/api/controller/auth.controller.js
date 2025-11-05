import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { User } from '../models/db.model.js';
import { JWT_SECRET } from '../../config.js';

export const registerUser = (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password)
      return res.status(400).json({ error: 'Username and password are required.' });
    
    const existingUser = User.findOne({ username });
    if (existingUser)
      return res.status(409).json({ error: 'User already exists.' });
    
    const hashedPassword = bcrypt.hashSync(password, 12);
    
    const userData = {
      _id: crypto.randomUUID(),
      username,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };
    
    const newUser = User.create(userData);
    
    newUser.save();
    
    return res.status(201).json({
      message: 'User created successfully',
      user: { _id: newUser._id, username: newUser.username },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Error creating user' });
  }
};

export const login = (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'User not found.' });
    
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials.' });
    
    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, {
      expiresIn: '1h',
    });
    
    return res.json({ message: 'Login successful', token });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Login error' });
  }
};

export const logout = (req, res) => {
  return res.json({ 
    message: 'Logout successful',
    user: req.user.username
  });
  
};