const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Hotel = require('./models/Hotel');
const Tour = require('./models/Tour');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/kilifi_tourism')
    .then(() => console.log('MongoDB Connected for seeding...'))
    .catch(err => console.log(err));

const adminUser = {
    name: 'Admin User',
    email: 'admin@kilifi.com',
    password: 'password123',
    role: 'admin'
};

const hotels = [
    {
        name: 'Silver Palm Spa & Resort',
        description: 'A luxurious resort with stunning ocean views and world-class amenities.',
        location: 'Kilifi Creek',
        pricePerNight: 250,
        amenities: ['Pool', 'Spa', 'Restaurant', 'Beach Access'],
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
        rating: 4.8,
        isFeatured: true,
        availableRooms: 10
    },
    {
        name: 'Mnarani Beach Club',
        description: 'Perfect for water sports enthusiasts and families looking for a relaxing getaway.',
        location: 'Kilifi Ferry',
        pricePerNight: 150,
        amenities: ['Sailing', 'Pool', 'Bar', 'Windsurfing'],
        images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4'],
        rating: 4.5,
        isFeatured: false,
        availableRooms: 20
    }
];

const tours = [
    {
        title: 'Kilifi Creek Bioluminescence Tour',
        description: 'Experience the magic of glowing waters in the dark of night.',
        location: 'Kilifi Creek',
        duration: '2 hours',
        price: 30,
        maxGroupSize: 10,
        images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e'],
        category: 'Nature',
        isFeatured: true
    },
    {
        title: 'Gede Ruins Historical Tour',
        description: 'Explore the ancient Swahili ruins and learn about the local history.',
        location: 'Watamu/Kilifi Road',
        duration: '4 hours',
        price: 45,
        maxGroupSize: 15,
        images: ['https://images.unsplash.com/photo-1544644130-3c190f844783'],
        category: 'Culture',
        isFeatured: false
    }
];

const importData = async () => {
    try {
        await Hotel.deleteMany();
        await Tour.deleteMany();
        await User.deleteMany();

        await User.create(adminUser);
        await Hotel.insertMany(hotels);
        await Tour.insertMany(tours);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
