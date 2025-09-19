const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');

// POST /email/send
router.post('/send', emailController.sendEmail);

module.exports = router;
