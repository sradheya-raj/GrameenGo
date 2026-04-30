const mongoose = require('mongoose');

const driverProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  approved: { type: Boolean, default: false },
  online: { type: Boolean, default: false },
  rating: { type: Number, default: 5.0 },
  totalTrips: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  currentLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  activeBookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }
}, { timestamps: true });

module.exports = mongoose.model('DriverProfile', driverProfileSchema);
