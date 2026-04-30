const Donation = require('../models/Donation');

const createDonation = async (req, res) => {
  try {
    const { donorName, email, amount, purpose } = req.body;
    const donation = await Donation.create({ donorName, email, amount, purpose });
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createDonation, getAllDonations };
