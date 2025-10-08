// server.cjs
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 7070;

app.use(cors());
app.use(express.json());

let notes = [
  { id: 1, content: 'Первая тестовая заметка' },
  { id: 2, content: 'Вторая тестовая заметка' }
];
let nextId = 3;

app.get('/notes', (req, res) => {
  res.json(notes);
});

// POST: принимает { id: 0, content: "..." }
app.post('/notes', (req, res) => {
  const body = req.body;
  if (!body || typeof body.content !== 'string') {
    return res.status(400).json({ error: 'Ожидается { id: 0, content: "..." }' });
  }
  const note = { id: nextId++, content: body.content };
  notes.push(note);
  res.status(201).end();
});

app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = notes.length;
  notes = notes.filter(n => n.id !== id);
  if (notes.length === before) {
    return res.status(404).json({ error: 'Заметка не найдена' });
  }
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
