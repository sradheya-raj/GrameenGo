require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const DriverProfile = require('../models/DriverProfile');
const Vehicle = require('../models/Vehicle');
const bcrypt = require('bcryptjs');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/grameengo');
        console.log('MongoDB Connected...');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const seedData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await DriverProfile.deleteMany();
    await Vehicle.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    // Create Admin
    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      phone: '1234567890',
      password: 'password123',
      role: 'admin'
    });

    // Create User
    await User.create({
      name: 'Test User',
      email: 'user@example.com',
      phone: '9876543210',
      password: 'password123', // Let pre('save') handle it
      role: 'user'
    });

    // Create Driver
    const driver = await User.create({
      name: 'Test Driver',
      email: 'driver@example.com',
      phone: '5555555555',
      password: 'password123',
      role: 'driver'
    });

    const profile = await DriverProfile.create({
      userId: driver._id,
      approved: true,
      online: true,
      rating: 4.8,
      totalTrips: 12,
      currentLocation: { lat: 20.296, lng: 85.824 } // Bhubaneswar mock
    });

    await Vehicle.create({
      driverId: driver._id,
      type: 'bike',
      plateNumber: 'OD-02-AB-1234',
      brand: 'Hero',
      model: 'Splendor',
      color: 'Black'
    });

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
