// src/server.ts
import express from 'express';
import cors from 'cors'; // Importe o cors
import routes from './routes';

const app = express();
app.use(cors()); // Use o cors ANTES de todas as rotas
app.use(express.json());
app.use('/api', routes);

// Rota de teste
app.get('/', (request, response) => {
  return response.json({ message: 'API do PET Estatística' });
});

app.listen(3333, () => {
  console.log('Servidor rodando na porta 3333');
});