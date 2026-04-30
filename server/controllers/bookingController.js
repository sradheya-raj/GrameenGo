const Booking = require('../models/Booking');
const DriverProfile = require('../models/DriverProfile');
const Tracking = require('../models/Tracking');

const calculateFare = (distanceKm, vehicleType) => {
  const baseFare = 20;
  const rates = { bike: 8, scooty: 7, car: 15, tractor: 20, truck: 25 };
  return baseFare + (distanceKm * (rates[vehicleType] || 10));
};

const createBooking = async (req, res) => {
  try {
    const { bookingType, vehicleType, pickupAddress, dropAddress, pickupLocation, dropLocation, distanceKm } = req.body;
    
    const fare = calculateFare(distanceKm || 5, vehicleType);
    const bookingCode = 'GG' + Math.floor(100000 + Math.random() * 900000);
    
    // Find nearest driver (simplification for prototype)
    const drivers = await DriverProfile.find({ online: true, approved: true });
    let assignedDriver = drivers.length > 0 ? drivers[0].userId : null;

    const booking = await Booking.create({
      bookingCode,
      userId: req.user._id,
      driverId: assignedDriver,
      bookingType,
      vehicleType,
      pickupAddress,
      dropAddress,
      pickupLocation,
      dropLocation,
      distanceKm,
      fare,
      status: assignedDriver ? 'driver_assigned' : 'searching'
    });

    if (assignedDriver) {
      await Tracking.create({
        bookingId: booking._id,
        userId: req.user._id,
        driverId: assignedDriver,
        userLocation: pickupLocation,
        driverLocation: pickupLocation // mock
      });
      // In real implementation, emit socket event here
    }

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('driverId', 'name phone').populate('userId', 'name phone');
    if (booking) res.json(booking);
    else res.status(404).json({ message: 'Booking not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      booking.status = status;
      if (status === 'completed') booking.completedAt = new Date();
      await booking.save();
      
      if (status === 'completed') {
          // Update driver stats
          if(booking.driverId) {
              const profile = await DriverProfile.findOne({userId: booking.driverId});
              if(profile) {
                  profile.totalTrips += 1;
                  profile.totalEarnings += booking.fare;
                  await profile.save();
              }
          }
      }

      res.json(booking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getBookingById, updateBookingStatus };
