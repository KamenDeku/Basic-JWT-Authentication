import express from 'express';
import api from './api/api.js';
import { PORT } from './config.js';

const app = express();

app.use(express.json());

app.use('/', api);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

