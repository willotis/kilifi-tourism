const express = require('express');
const router = express.Router();
const { trackEvent, getDashboardStats } = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', trackEvent);
router.get('/dashboard', protect, admin, getDashboardStats);

module.exports = router;
