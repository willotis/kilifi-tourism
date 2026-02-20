const express = require('express');
const router = express.Router();
const { initiateSTKPush, paymentCallback } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/stkpush', protect, initiateSTKPush);
router.post('/callback', paymentCallback);

module.exports = router;
