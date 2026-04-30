const mongoose = require('mongoose');

const trackingSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  driverLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  userLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  eta: { type: Number },
  polyline: { type: String },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Tracking', trackingSchema);
