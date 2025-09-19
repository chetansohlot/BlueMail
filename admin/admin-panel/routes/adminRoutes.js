const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/create-client', adminController.createClient);
router.post('/start-service', adminController.startService);
router.post('/stop-service', adminController.stopService);

module.exports = router;
