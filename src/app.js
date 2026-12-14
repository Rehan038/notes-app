const path = require('path');
const express = require('express');

function createApp(store) {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.get('/api/notes', async (req, res, next) => {
    try {
      res.json(await store.list());
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/notes', async (req, res, next) => {
    const text = String(req.body?.text || '').trim();
    if (!text) return res.status(400).json({ error: 'text is required' });
    try {
      await store.add(text);
      res.status(201).json({ text });
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/notes/count', async (req, res, next) => {
    try {
      res.json({ count: (await store.list()).length });
    } catch (error) {
      next(error);
    }
  });

  return app;
}

module.exports = { createApp };
