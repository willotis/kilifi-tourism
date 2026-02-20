const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    itinerary: [{
        day: Number,
        activities: String
    }],
    images: [String],
    category: { type: String, enum: ['Adventure', 'Culture', 'Beach', 'Nature'], default: 'Adventure' },
    maxGroupSize: { type: Number, required: true },
    isFeatured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tour', tourSchema);
