const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const emailRoutes = require("./routes/emailRoutes"); // Import your routes

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.json());

// Socket.io connection
io.on("connection", (socket) => {
  console.log("Client connected", socket.id);
});

// Mount email routes
app.use("/email", emailRoutes);

// Attach io to req for use in controller (optional)
app.use((req, res, next) => {
  req.io = io;
  next();
});

server.listen(5001, () => console.log("Email service running on 5001"));
