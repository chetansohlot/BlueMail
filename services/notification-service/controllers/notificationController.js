const Notification = require('../models/Notification');
let io;

// Initialize Socket.io instance
exports.initSocket = (serverIo) => {
  io = serverIo;
  io.on('connection', (socket) => {
    console.log('User connected to notifications');
  });
};

// Send notification
exports.sendNotification = async (req, res) => {
  const { userEmail, message } = req.body;
  try {
    const notification = await Notification.create({ userEmail, message });
    
    // Emit notification via Socket.io
    io.emit(userEmail, notification);
    
    res.json({ success: true, notification });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark notification as read
exports.markAsRead = async (req, res) => {
  const { id } = req.params;
  try {
    const notification = await Notification.findByPk(id);
    if (!notification) return res.status(404).json({ error: 'Notification not found' });

    notification.read = true;
    await notification.save();
    res.json({ success: true, notification });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
