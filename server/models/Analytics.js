const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
    eventType: { type: String, enum: ['page_view', 'booking_click', 'search'], required: true },
    targetId: { type: String }, // Can be Hotel ID, Tour ID, or Page name
    userIP: { type: String },
    userAgent: { type: String },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analytics', analyticsSchema);
