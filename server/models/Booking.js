const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingCode: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  bookingType: { type: String, enum: ['ride', 'parcel', 'goods', 'emergency'], required: true },
  vehicleType: { type: String, enum: ['bike', 'scooty', 'car', 'tractor', 'truck'], required: true },
  pickupAddress: { type: String, required: true },
  dropAddress: { type: String, required: true },
  pickupLocation: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  dropLocation: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  distanceKm: { type: Number },
  etaMin: { type: Number },
  fare: { type: Number },
  paymentMethod: { type: String, enum: ['cash', 'online'], default: 'cash' },
  paymentStatus: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  status: {
    type: String,
    enum: ['searching', 'driver_assigned', 'accepted', 'arriving', 'picked_up', 'ongoing', 'completed', 'cancelled'],
    default: 'searching'
  },
  completedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
