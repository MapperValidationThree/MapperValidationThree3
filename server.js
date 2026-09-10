// This is a test Express app.
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import morgan from 'morgan';
import { createHtmlContent } from './utils.js';
import helloRoute from './routes/hello.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.send(`API, ${req.query.name}!`);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.post('/api/calculate', (req, res) => {
  const { expression } = req.body;

  if (!expression) {
    return res.status(400).json({ error: 'Expression is required' });
  }

  res.send(createHtmlContent(expression));
});

app.use(helloRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
