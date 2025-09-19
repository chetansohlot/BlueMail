const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

router.post('/send', notificationController.sendNotification);
router.put('/:id/read', notificationController.markAsRead);

module.exports = router;
