const express = require('express');
const router = express.Router();
const inboxController = require('../controllers/inboxController');

// Get all emails for a user
router.get('/', inboxController.getInbox);

// Mark email as read
router.put('/:emailId/read', inboxController.markAsRead);

module.exports = router;
