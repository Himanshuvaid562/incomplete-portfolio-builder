const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// serve frontend
app.use(express.static('public'));

let projects = [
  { id: 1, title: "AI Chatbot", desc: "Built using NLP" },
  { id: 2, title: "Portfolio", desc: "Dashboard UI" }
];

// API
app.get('/api/projects', (req, res) => res.json(projects));

app.post('/api/projects', (req, res) => {
  const newProject = { id: Date.now(), ...req.body };
  projects.push(newProject);
  res.json(newProject);
});

app.put('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  projects = projects.map(p => p.id === id ? { ...p, ...req.body } : p);
  res.json({ success: true });
});

app.delete('/api/projects/:id', (req, res) => {
  const id = Number(req.params.id);
  projects = projects.filter(p => p.id !== id);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Server running → http://localhost:5000/login.html');
});