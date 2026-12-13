import 'dotenv/config';

import http from 'node:http';
import { Server } from 'socket.io';
import app from './src/app.js';
import { getDb } from './src/config/db.js';
import initializeChatSocket from './src/sockets/chatSocket.js';

if (!process.env.JWT_SECRET) {
  console.error('Fatal: JWT_SECRET is not configured in .env');
  process.exit(1);
}

const PORT = process.env.PORT || 5000;

getDb();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

initializeChatSocket(io);

server.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
