const Analytics = require('../models/Analytics');
const Booking = require('../models/Booking');

// @desc    Track an event
// @route   POST /api/analytics
// @access  Public
const trackEvent = async (req, res) => {
    try {
        const { eventType, targetId } = req.body;
        await Analytics.create({
            eventType,
            targetId,
            userIP: req.ip,
            userAgent: req.headers['user-agent']
        });
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get dashboard stats (Admin)
// @route   GET /api/analytics/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    try {
        const totalBookings = await Booking.countDocuments();
        const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
        const totalRevenue = await Booking.aggregate([
            { $match: { status: 'confirmed' } },
            { $group: { _id: null, total: { $sum: '$totalPrice' } } }
        ]);

        const pageViews = await Analytics.countDocuments({ eventType: 'page_view' });

        res.json({
            totalBookings,
            confirmedBookings,
            totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
            pageViews
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { trackEvent, getDashboardStats };
