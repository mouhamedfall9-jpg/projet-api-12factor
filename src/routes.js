const express = require('express');
const router = express.Router();
const validateInput = (req, res, next) => {
  const { name } = req.body;
  if (req.method === 'POST' && !name) {
    return res.status(400).json({ error: 'Le champ name est requis' });
  }
  next();
};

router.use(validateInput);

router.post('/items', (req, res) => {
  const { name } = req.body;
  res.status(201).json({ message: 'Item créé', item: { name } });
});

router.get('/', (req, res) => {
  res.json({ message: 'API 12-Factor opérationnelle', version: '1.0.0' });
});

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    environment: process.env.NODE_ENV
  });
});

router.get('/config', (req, res) => {
  res.json({
    app: process.env.APP_NAME,
    env: process.env.NODE_ENV,
    port: process.env.PORT
  });
});

module.exports = router;