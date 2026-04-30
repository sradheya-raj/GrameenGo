const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['bike', 'scooty', 'car', 'tractor', 'truck'], required: true },
  plateNumber: { type: String, required: true },
  brand: { type: String },
  model: { type: String },
  color: { type: String },
  capacity: { type: Number },
  goodsSupported: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
