require('dotenv').config();
const express = require('express');
const cors = require('cors');
const startWebSocketServer = require('./websocket');

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Backend API is running 🚀' });
});

app.listen(PORT, () => {
  console.log(`HTTP server running on http://localhost:${PORT}`);
});

// start WS
startWebSocketServer(process.env.WS_PORT);
