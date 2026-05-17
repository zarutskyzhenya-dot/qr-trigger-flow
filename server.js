const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/ping', (req, res) => {
  res.send('ok');
});

app.get('/go/1', (req, res) => {
  if (!process.env.URL_GOOGLE) return res.status(500).send('URL_GOOGLE not configured');
  io.emit('switch', { playlist: 'instagram' });
  res.redirect(302, process.env.URL_GOOGLE);
});

app.get('/go/2', (req, res) => {
  if (!process.env.URL_INSTAGRAM) return res.status(500).send('URL_INSTAGRAM not configured');
  io.emit('switch', { playlist: 'google' });
  res.redirect(302, process.env.URL_INSTAGRAM);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
