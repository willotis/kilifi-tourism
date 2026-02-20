const express = require('express');
const router = express.Router();
const { authUser, registerUser, deleteUserProfile, refreshAccessToken, logoutUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', authUser);
router.route('/register').post(registerUser);
router.route('/profile').delete(protect, deleteUserProfile);
router.post('/refresh', refreshAccessToken);
router.post('/logout', logoutUser);

module.exports = router;
