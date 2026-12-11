import express from 'express';
import logger from './middlewares/logger.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.use('/tasks', taskRoutes);

// Tanımsız bir adrese gelen istekler için 404
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint bulunamadı' });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API http://localhost:${PORT} adresinde çalışıyor`);
});
