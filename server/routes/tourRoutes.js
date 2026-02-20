const express = require('express');
const router = express.Router();
const { getTours, createTour, updateTour, deleteTour } = require('../controllers/tourController');
const { protect, admin } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.route('/')
    .get(getTours)
    .post(protect, admin, upload.array('images', 5), createTour);

router.route('/:id')
    .put(protect, admin, updateTour)
    .delete(protect, admin, deleteTour);

module.exports = router;
