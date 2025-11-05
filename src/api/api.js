import { Router } from 'express';
import router from '../routes/index.routes.js';

const api = Router();

api.use('/', router);

export default api;
