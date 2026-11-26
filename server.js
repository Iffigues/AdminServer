require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const API_URL = process.env.API_BASE_URL;
const AUTH_ENDPOINT = process.env.AUTH_ENDPOINT || '/api/v1/auth/signin';

app.post(AUTH_ENDPOINT, async (req, res) => {
  const { email, password } = req.body;
  // Forward vers le service d'authentification interne
  const response = await fetch(`${API_URL}${AUTH_ENDPOINT}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  res.status(response.status).json(data);
});

app.post('/api/v1/auth/signup', async (req, res) => {
  const response = await fetch(`${API_URL}/api/v1/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body)
  });
  const data = await response.json();
  res.status(response.status).json(data);
});

app.listen(process.env.PORT || 3000);