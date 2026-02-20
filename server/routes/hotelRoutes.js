const express = require('express');
const router = express.Router();
const { getHotels, createHotel, updateHotel, deleteHotel } = require('../controllers/hotelController');
const { protect, admin } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.route('/')
    .get(getHotels)
    .post(protect, admin, upload.array('images', 5), createHotel);

router.route('/:id')
    .put(protect, admin, updateHotel)
    .delete(protect, admin, deleteHotel);

module.exports = router;
