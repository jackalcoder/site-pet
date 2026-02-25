import express from 'express';
import cors from 'cors';
import routes from './routes';

const app = express();

app.use(cors());

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api', routes);

app.get('/', (req, res) => {
  return res.json({ message: 'API do PET Estatística Online 🚀' });
});

app.listen(3333, () => {
  console.log('Servidor rodando na porta 3333');
});