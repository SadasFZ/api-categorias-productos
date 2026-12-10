import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'node:fs';
import { PORT } from './config/config.js';
import { sequelize } from './db/conexion.js';
import './models/CategoryModel.js';
import './models/ProductModel.js';
import apiRouter from './router/apiRouter.js';

const app = express();
const swaggerDocument = JSON.parse(readFileSync(new URL('./docs/openapi.json', import.meta.url), 'utf8'));
app.use(cors());
app.use(express.json());
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.get('/', (_req, res) => res.json({ message: 'API REST de categorías y productos', docs: '/api' }));
app.get('/api', (_req, res) => res.json({ endpoints: { categories: '/api/categories', products: '/api/products' } }));
app.use('/api', apiRouter);
app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'El cuerpo JSON no es válido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    const port = Number(PORT) || 3000;
    app.listen(port, () => console.log(`API disponible en http://localhost:${port}`));
  } catch (error) {
    console.error('No se pudo iniciar la API:', error.message);
    process.exitCode = 1;
  }
};

start();
