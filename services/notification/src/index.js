const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const os = require('os');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const SERVICE_NAME = process.env.SERVICE_NAME || 'Notifications Service';
const PORT = parseInt(process.env.PORT || '3000', 10);
const MESSAGE = process.env.COMMON_MESSAGE || 'Hello from microservice';
const VERSION = process.env.VERSION || 'v1';

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: SERVICE_NAME, time: new Date().toISOString() });
});

app.get('/', (_req, res) => {
  res.json({
    service: SERVICE_NAME,
    message: MESSAGE,
    version: VERSION,
    hostname: os.hostname(),
    time: new Date().toISOString()
  });
});

app.post('/echo', (req, res) => {
  res.json({
    service: SERVICE_NAME,
    received: req.body,
    time: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`[${SERVICE_NAME}] listening on port ${PORT}`);
});
