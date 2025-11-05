import { Router } from 'express';
import { registerUser, login, logout } from '../api/controller/auth.controller.js';
import { verifyToken } from '../api/auth/auth.middleware.js';

const router = Router();

router.post('/register', registerUser);
router.post('/login', login);
router.post('/logout', verifyToken, logout);

export default router;