const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const notificationRoutes = require('./routes/notificationRoutes');
const notificationController = require('./controllers/notificationController');
const sequelize = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/notifications', notificationRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Initialize Socket.io in controller
notificationController.initSocket(io);

sequelize.sync().then(() => {
  server.listen(5004, () => console.log('Notification Service running on port 5004'));
});
