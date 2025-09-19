const express = require('express');
const router = express.Router();
const attachmentController = require('../controllers/attachmentController');

// Upload attachment
router.post('/upload', attachmentController.uploadAttachment);

// Download attachment
router.get('/:id/download', attachmentController.downloadAttachment);

module.exports = router;
