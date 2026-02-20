const Tour = require('../models/Tour');

// @desc    Get all tours
// @route   GET /api/tours
// @access  Public
const getTours = async (req, res) => {
    try {
        const tours = await Tour.find({});
        res.json(tours);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @access  Private/Admin
const createTour = async (req, res) => {
    try {
        const tourData = { ...req.body };

        if (req.files && req.files.length > 0) {
            tourData.images = req.files.map(file => file.path);
        } else if (typeof req.body.images === 'string') {
            tourData.images = [req.body.images];
        }

        const tour = new Tour(tourData);
        const createdTour = await tour.save();
        res.status(201).json(createdTour);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a tour
// @route   PUT /api/tours/:id
// @access  Private/Admin
const updateTour = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.id);
        if (tour) {
            Object.assign(tour, req.body);
            const updatedTour = await tour.save();
            res.json(updatedTour);
        } else {
            res.status(404).json({ message: 'Tour not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a tour
// @route   DELETE /api/tours/:id
// @access  Private/Admin
const deleteTour = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.id);
        if (tour) {
            await tour.deleteOne();
            res.json({ message: 'Tour removed' });
        } else {
            res.status(404).json({ message: 'Tour not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getTours, createTour, updateTour, deleteTour };
