const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    listingType: { type: String, enum: ['Hotel', 'Tour'], required: true },
    listingId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'listingType' },
    checkIn: { type: Date },
    checkOut: { type: Date },
    guests: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
