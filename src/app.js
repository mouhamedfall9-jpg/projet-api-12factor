require('dotenv').config();
const express = require('express');
const routes = require('./routes');

const app = express();
app.use(express.json());
app.use('/', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[${process.env.APP_NAME}] Running on port ${PORT} (${process.env.NODE_ENV})`);
});

module.exports = app;