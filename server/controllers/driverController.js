const DriverProfile = require('../models/DriverProfile');
const Booking = require('../models/Booking');

const getDriverProfile = async (req, res) => {
  try {
    let profile = await DriverProfile.findOne({ userId: req.user._id }).populate('userId', '-password');
    if (!profile) {
       profile = await DriverProfile.create({ userId: req.user._id });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleOnline = async (req, res) => {
  try {
    const profile = await DriverProfile.findOne({ userId: req.user._id });
    if (profile) {
      profile.online = !profile.online;
      await profile.save();
      res.json(profile);
    } else {
      res.status(404).json({ message: 'Profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    const profile = await DriverProfile.findOneAndUpdate(
      { userId: req.user._id },
      { currentLocation: { lat, lng } },
      { new: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDriverRequests = async (req, res) => {
  try {
    const requests = await Booking.find({ driverId: req.user._id, status: { $in: ['driver_assigned', 'accepted', 'arriving', 'picked_up', 'ongoing'] } }).populate('userId', 'name phone');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDriverEarnings = async (req, res) => {
  try {
    const profile = await DriverProfile.findOne({ userId: req.user._id });
    res.json({ totalEarnings: profile?.totalEarnings || 0, totalTrips: profile?.totalTrips || 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDriverProfile, toggleOnline, updateLocation, getDriverRequests, getDriverEarnings };
